from fastapi import APIRouter, HTTPException, status, Depends, Response
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from datetime import date
import os
import uuid

from database import get_db
from models import User, Activity, Certificate
from schemas import CertificateResponse
from auth import get_current_user
from utils.certificate_generator import create_certificate
from utils.qr_utils import create_verification_url

router = APIRouter(tags=["Certificates"])

@router.get("/certificates/download/{certificate_id}")
async def download_certificate(
    certificate_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Download certificate PDF"""
    certificate = db.query(Certificate).filter(Certificate.unique_id == certificate_id).first()
    
    if not certificate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Certificate not found"
        )
    
    # Check if user has permission to download this certificate
    if (current_user.role == "student" and 
        certificate.activity.user_id != current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to download this certificate"
        )
    
    # Check if certificate file exists
    if not os.path.exists(certificate.file_path):
        # Generate certificate if it doesn't exist
        verification_url = create_verification_url(certificate_id)
        
        create_certificate(
            student_name=certificate.student_name,
            activity_title=certificate.activity.title,
            issue_date=certificate.issue_date,
            certificate_id=certificate_id,
            verification_url=verification_url,
            output_path=certificate.file_path
        )
    
    return FileResponse(
        path=certificate.file_path,
        filename=f"certificate_{certificate_id}.pdf",
        media_type="application/pdf"
    )

@router.get("/certificates/generate/{activity_id}")
async def generate_certificate(
    activity_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Generate certificate for approved activity"""
    activity = db.query(Activity).filter(Activity.id == activity_id).first()
    
    if not activity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Activity not found"
        )
    
    if activity.status != "approved":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Activity must be approved to generate certificate"
        )
    
    # Check if user has permission
    if (current_user.role == "student" and 
        activity.user_id != current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to generate certificate for this activity"
        )
    
    # Check if certificate already exists
    existing_certificate = db.query(Certificate).filter(Certificate.activity_id == activity_id).first()
    if existing_certificate:
        return {"certificate_id": existing_certificate.unique_id, "message": "Certificate already exists"}
    
    # Generate unique certificate ID
    certificate_id = str(uuid.uuid4())
    
    # Create certificate file path
    certificates_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "certificates")
    os.makedirs(certificates_dir, exist_ok=True)
    file_path = os.path.join(certificates_dir, f"{certificate_id}.pdf")
    
    # Create certificate record
    db_certificate = Certificate(
        activity_id=activity_id,
        student_name=activity.user.name,
        issue_date=date.today(),
        file_path=file_path,
        unique_id=certificate_id
    )
    
    db.add(db_certificate)
    db.commit()
    db.refresh(db_certificate)
    
    # Generate certificate PDF
    verification_url = create_verification_url(certificate_id)
    
    try:
        create_certificate(
            student_name=activity.user.name,
            activity_title=activity.title,
            issue_date=date.today(),
            certificate_id=certificate_id,
            verification_url=verification_url,
            output_path=file_path
        )
    except Exception as e:
        # If certificate generation fails, remove database record
        db.delete(db_certificate)
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate certificate: {str(e)}"
        )
    
    return {"certificate_id": certificate_id, "message": "Certificate generated successfully"}

@router.get("/verify/{certificate_id}", response_model=CertificateResponse)
async def verify_certificate(certificate_id: str, db: Session = Depends(get_db)):
    """Verify certificate authenticity"""
    certificate = db.query(Certificate).filter(Certificate.unique_id == certificate_id).first()
    
    if not certificate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Certificate not found or invalid"
        )
    
    return CertificateResponse(
        id=certificate.id,
        unique_id=certificate.unique_id,
        student_name=certificate.student_name,
        activity_title=certificate.activity.title,
        issue_date=certificate.issue_date,
        is_valid=True
    )