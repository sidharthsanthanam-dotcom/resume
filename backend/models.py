import enum
import uuid
from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, Enum, JSON, ARRAY
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class UserRole(str, enum.Enum):
    seeker = "seeker"
    recruiter = "recruiter"
    admin = "admin"

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(Enum(UserRole))
    is_active = Column(Boolean, default=True)
    
    profile = relationship("SeekerProfile", back_populates="user", uselist=False)
    jobs = relationship("JobPost", back_populates="recruiter")
    applications = relationship("Application", back_populates="seeker")


class SeekerProfile(Base):
    __tablename__ = "seeker_profiles"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"))
    full_name = Column(String)
    skills = Column(String) # Store as comma separated string for sqlite compatibility
    experience_years = Column(Integer)
    resume_url = Column(String)
    
    user = relationship("User", back_populates="profile")


class JobPost(Base):
    __tablename__ = "job_posts"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    recruiter_id = Column(String, ForeignKey("users.id"))
    title = Column(String)
    description = Column(String)
    required_skills = Column(String) # Store as comma separated string for sqlite
    min_experience = Column(Integer)
    status = Column(String, default="active")
    
    recruiter = relationship("User", back_populates="jobs")
    applications = relationship("Application", back_populates="job")


class Application(Base):
    __tablename__ = "applications"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    job_id = Column(String, ForeignKey("job_posts.id"))
    seeker_id = Column(String, ForeignKey("users.id"))
    status = Column(String, default="applied") # applied, shortlisted, interviewed
    ai_score = Column(Float, nullable=True)
    ai_feedback = Column(String, nullable=True) # Store as string (JSON dumps) for sqlite
    
    job = relationship("JobPost", back_populates="applications")
    seeker = relationship("User", back_populates="applications")
