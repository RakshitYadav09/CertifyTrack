from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Date, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime, date
from database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, nullable=False)  # "student" or "admin"
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationship
    activities = relationship("Activity", back_populates="user")

class Activity(Base):
    __tablename__ = "activities"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String, nullable=False)
    date = Column(Date, nullable=False)
    proof_file = Column(String, nullable=True)  # Optional file path
    status = Column(String, default="pending")  # "pending", "approved", "rejected"
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship("User", back_populates="activities")
    certificate = relationship("Certificate", back_populates="activity", uselist=False)

class Certificate(Base):
    __tablename__ = "certificates"
    
    id = Column(Integer, primary_key=True, index=True)
    activity_id = Column(Integer, ForeignKey("activities.id"), nullable=False)
    student_name = Column(String, nullable=False)
    issue_date = Column(Date, default=date.today)
    file_path = Column(String, nullable=False)
    unique_id = Column(String, unique=True, index=True, nullable=False)  # UUID
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationship
    activity = relationship("Activity", back_populates="certificate")