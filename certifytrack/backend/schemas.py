from pydantic import BaseModel
from typing import Optional, List
from datetime import date, datetime

# User schemas
class UserBase(BaseModel):
    name: str
    email: str
    role: str

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class User(UserBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    role: str

# Activity schemas
class ActivityBase(BaseModel):
    title: str
    description: str
    category: str
    date: date
    proof_file: Optional[str] = None

class ActivityCreate(ActivityBase):
    pass

class ActivityUpdate(BaseModel):
    status: str

class Activity(ActivityBase):
    id: int
    user_id: int
    status: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class ActivityResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    date: date
    status: str
    student_name: Optional[str] = None
    certificate_id: Optional[str] = None

# Certificate schemas
class CertificateBase(BaseModel):
    student_name: str
    issue_date: date

class Certificate(CertificateBase):
    id: int
    activity_id: int
    file_path: str
    unique_id: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class CertificateResponse(BaseModel):
    id: int
    unique_id: str
    student_name: str
    activity_title: str
    issue_date: date
    is_valid: bool = True

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class TokenData(BaseModel):
    email: Optional[str] = None