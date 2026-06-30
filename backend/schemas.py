from pydantic import BaseModel, EmailStr
from typing import Optional, List
from models import UserRole

# --- Users ---
class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str
    role: UserRole

class UserResponse(UserBase):
    id: str
    role: UserRole
    is_active: bool

    class Config:
        from_attributes = True

# --- Seeker Profile ---
class SeekerProfileBase(BaseModel):
    full_name: str
    skills: str
    experience_years: int
    resume_url: Optional[str] = None

class SeekerProfileCreate(SeekerProfileBase):
    pass

class SeekerProfileResponse(SeekerProfileBase):
    id: str
    user_id: str

    class Config:
        from_attributes = True

# --- Job Post ---
class JobPostBase(BaseModel):
    title: str
    description: str
    required_skills: str
    min_experience: int

class JobPostCreate(JobPostBase):
    pass

class JobPostResponse(JobPostBase):
    id: str
    recruiter_id: str
    status: str

    class Config:
        from_attributes = True

# --- Application ---
class ApplicationBase(BaseModel):
    job_id: str

class ApplicationCreate(ApplicationBase):
    pass

class ApplicationResponse(ApplicationBase):
    id: str
    seeker_id: str
    status: str
    ai_score: Optional[float] = None
    ai_feedback: Optional[str] = None

    class Config:
        from_attributes = True

# --- Auth ---
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
    role: Optional[str] = None
