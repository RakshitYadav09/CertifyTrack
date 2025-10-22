from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models import User, Activity, Certificate
from schemas import ActivityCreate, ActivityResponse, ActivityUpdate
from auth import get_current_user, get_current_admin, get_current_student

router = APIRouter(tags=["Activities"])

@router.post("/activities/submit", response_model=ActivityResponse)
def submit_activity(
    activity: ActivityCreate,
    current_user: User = Depends(get_current_student),
    db: Session = Depends(get_db)
):
    """Submit a new activity for approval"""
    db_activity = Activity(
        user_id=current_user.id,
        title=activity.title,
        description=activity.description,
        category=activity.category,
        date=activity.date,
        proof_file=activity.proof_file,
        status="pending"
    )
    
    db.add(db_activity)
    db.commit()
    db.refresh(db_activity)
    
    return ActivityResponse(
        id=db_activity.id,
        title=db_activity.title,
        description=db_activity.description,
        category=db_activity.category,
        date=db_activity.date,
        status=db_activity.status,
        student_name=current_user.name
    )

@router.get("/activities/student/{user_id}", response_model=List[ActivityResponse])
def get_student_activities(
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get activities for a specific student"""
    # Students can only see their own activities, admins can see any
    if current_user.role == "student" and current_user.id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view these activities"
        )
    
    activities = db.query(Activity).filter(Activity.user_id == user_id).all()
    
    result = []
    for activity in activities:
        certificate_id = None
        if activity.status == "approved" and activity.certificate:
            certificate_id = activity.certificate.unique_id
            
        result.append(ActivityResponse(
            id=activity.id,
            title=activity.title,
            description=activity.description,
            category=activity.category,
            date=activity.date,
            status=activity.status,
            student_name=activity.user.name,
            certificate_id=certificate_id
        ))
    
    return result

@router.get("/activities/my", response_model=List[ActivityResponse])
def get_my_activities(
    current_user: User = Depends(get_current_student),
    db: Session = Depends(get_db)
):
    """Get current student's activities"""
    activities = db.query(Activity).filter(Activity.user_id == current_user.id).all()
    
    result = []
    for activity in activities:
        certificate_id = None
        if activity.status == "approved" and activity.certificate:
            certificate_id = activity.certificate.unique_id
            
        result.append(ActivityResponse(
            id=activity.id,
            title=activity.title,
            description=activity.description,
            category=activity.category,
            date=activity.date,
            status=activity.status,
            student_name=current_user.name,
            certificate_id=certificate_id
        ))
    
    return result

@router.get("/activities/all", response_model=List[ActivityResponse])
def get_all_activities(
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Get all activities (admin only)"""
    activities = db.query(Activity).join(User).all()
    
    result = []
    for activity in activities:
        certificate_id = None
        if activity.status == "approved" and activity.certificate:
            certificate_id = activity.certificate.unique_id
            
        result.append(ActivityResponse(
            id=activity.id,
            title=activity.title,
            description=activity.description,
            category=activity.category,
            date=activity.date,
            status=activity.status,
            student_name=activity.user.name,
            certificate_id=certificate_id
        ))
    
    return result

@router.put("/activities/approve/{activity_id}")
def approve_activity(
    activity_id: int,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Approve an activity and trigger certificate generation"""
    activity = db.query(Activity).filter(Activity.id == activity_id).first()
    
    if not activity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Activity not found"
        )
    
    if activity.status == "approved":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Activity already approved"
        )
    
    # Update activity status
    activity.status = "approved"
    db.commit()
    
    # Certificate generation will be handled by the certificate route
    # when the certificate is requested for download
    
    return {"message": "Activity approved successfully"}

@router.put("/activities/reject/{activity_id}")
def reject_activity(
    activity_id: int,
    current_user: User = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Reject an activity"""
    activity = db.query(Activity).filter(Activity.id == activity_id).first()
    
    if not activity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Activity not found"
        )
    
    if activity.status == "rejected":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Activity already rejected"
        )
    
    # Update activity status
    activity.status = "rejected"
    db.commit()
    
    return {"message": "Activity rejected successfully"}