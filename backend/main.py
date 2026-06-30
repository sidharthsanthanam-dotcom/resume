from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import string
import secrets
import json

import models, schemas, database, auth, ai_engine

# Initialize database
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Job Seeking Platform API")

# Setup CORS to allow all subdomains in development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Update for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def read_root():
    return {"message": "Welcome to the Job Seeking Platform API. Visit /docs for the API documentation."}


# --- AUTHENTICATION ---
@app.post("/api/v1/auth/register", response_model=schemas.UserResponse)
def register_seeker(user: schemas.UserCreate, db: Session = Depends(get_db)):
    if user.role != models.UserRole.seeker:
        raise HTTPException(status_code=400, detail="Only seekers can self-register")
    
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(email=user.email, hashed_password=hashed_password, role=user.role)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/v1/auth/login")
def login(user: schemas.UserCreate, db: Session = Depends(get_db)):
    # Note: For OAuth2PasswordBearer, standard form data is expected, but for simplicity here we use JSON body.
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if not db_user or not auth.verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    access_token = auth.create_access_token(data={"sub": db_user.email, "role": db_user.role.value})
    return {"access_token": access_token, "token_type": "bearer", "role": db_user.role.value}


# --- ADMIN ENDPOINTS ---
def generate_random_password(length=12):
    alphabet = string.ascii_letters + string.digits + string.punctuation
    return ''.join(secrets.choice(alphabet) for i in range(length))

@app.post("/api/v1/admin/recruiters", response_model=schemas.UserResponse)
def add_recruiter(user: schemas.UserBase, db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.admin))):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Auto-generate secure password
    raw_password = generate_random_password()
    hashed_password = auth.get_password_hash(raw_password)
    
    new_user = models.User(email=user.email, hashed_password=hashed_password, role=models.UserRole.recruiter)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    # In a real app, send the raw_password via email here
    print(f"!!! RECRUITER CREATED !!! Email: {user.email}, Password: {raw_password}")
    
    return new_user

@app.get("/api/v1/admin/recruiters", response_model=List[schemas.UserResponse])
def list_recruiters(db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.admin))):
    return db.query(models.User).filter(models.User.role == models.UserRole.recruiter).all()


# --- RECRUITER ENDPOINTS ---
@app.post("/api/v1/recruiter/jobs", response_model=schemas.JobPostResponse)
def create_job(job: schemas.JobPostCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.recruiter))):
    new_job = models.JobPost(**job.dict(), recruiter_id=current_user.id)
    db.add(new_job)
    db.commit()
    db.refresh(new_job)
    return new_job

@app.get("/api/v1/recruiter/jobs", response_model=List[schemas.JobPostResponse])
def get_recruiter_jobs(db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.recruiter))):
    return db.query(models.JobPost).filter(models.JobPost.recruiter_id == current_user.id).all()

@app.get("/api/v1/recruiter/jobs/{job_id}/applicants")
def get_job_applicants(job_id: str, db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.recruiter))):
    job = db.query(models.JobPost).filter(models.JobPost.id == job_id, models.JobPost.recruiter_id == current_user.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    applications = db.query(models.Application).filter(models.Application.job_id == job_id).order_by(models.Application.ai_score.desc()).all()
    
    result = []
    for app in applications:
        seeker = db.query(models.User).filter(models.User.id == app.seeker_id).first()
        profile = db.query(models.SeekerProfile).filter(models.SeekerProfile.user_id == seeker.id).first()
        result.append({
            "application_id": app.id,
            "status": app.status,
            "ai_score": app.ai_score,
            "ai_feedback": json.loads(app.ai_feedback) if app.ai_feedback else [],
            "seeker_email": seeker.email,
            "seeker_name": profile.full_name if profile else "Unknown",
            "resume_url": profile.resume_url if profile else None
        })
    return result

@app.put("/api/v1/recruiter/applicants/{application_id}/status")
def update_applicant_status(application_id: str, status: str, db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.recruiter))):
    application = db.query(models.Application).filter(models.Application.id == application_id).first()
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
    
    # Verify the recruiter owns the job
    job = db.query(models.JobPost).filter(models.JobPost.id == application.job_id).first()
    if job.recruiter_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
        
    application.status = status
    db.commit()
    return {"message": "Status updated successfully"}


# --- SEEKER ENDPOINTS ---
@app.put("/api/v1/seeker/profile", response_model=schemas.SeekerProfileResponse)
def update_profile(profile: schemas.SeekerProfileCreate, db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.seeker))):
    db_profile = db.query(models.SeekerProfile).filter(models.SeekerProfile.user_id == current_user.id).first()
    if db_profile:
        for key, value in profile.dict().items():
            setattr(db_profile, key, value)
    else:
        db_profile = models.SeekerProfile(**profile.dict(), user_id=current_user.id)
        db.add(db_profile)
    
    db.commit()
    db.refresh(db_profile)
    return db_profile

@app.get("/api/v1/seeker/jobs", response_model=List[schemas.JobPostResponse])
def list_jobs(db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.seeker))):
    return db.query(models.JobPost).filter(models.JobPost.status == "active").all()

@app.post("/api/v1/seeker/jobs/{job_id}/apply")
def apply_job(job_id: str, resume_text: str, db: Session = Depends(get_db), current_user: models.User = Depends(auth.require_role(models.UserRole.seeker))):
    # Check if already applied
    existing_app = db.query(models.Application).filter(
        models.Application.job_id == job_id, 
        models.Application.seeker_id == current_user.id
    ).first()
    if existing_app:
        raise HTTPException(status_code=400, detail="Already applied to this job")
        
    job = db.query(models.JobPost).filter(models.JobPost.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    # Calculate AI Score
    required_skills = [s.strip() for s in job.required_skills.split(",")] if job.required_skills else []
    score_result = ai_engine.calculate_ai_score(
        resume_text=resume_text,
        required_skills=required_skills,
        min_experience=job.min_experience,
        job_description=job.description
    )
    
    application = models.Application(
        job_id=job_id,
        seeker_id=current_user.id,
        ai_score=score_result["total_score"],
        ai_feedback=score_result["details"]
    )
    db.add(application)
    db.commit()
    db.refresh(application)
    
    return {"message": "Applied successfully", "ai_score": application.ai_score}

