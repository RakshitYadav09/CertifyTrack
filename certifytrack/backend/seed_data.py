from sqlalchemy.orm import Session
from database import get_db, create_tables
from models import User
from auth import hash_password
import sys

def create_demo_accounts():
    """Create demo accounts for testing"""
    create_tables()
    
    # Get database session
    db = next(get_db())
    
    try:
        # Check if demo accounts already exist
        existing_admin = db.query(User).filter(User.email == "admin@certifytrack.com").first()
        existing_student = db.query(User).filter(User.email == "student@certifytrack.com").first()
        
        if existing_admin and existing_student:
            print("Demo accounts already exist!")
            return
        
        # Create demo admin account
        if not existing_admin:
            admin_user = User(
                name="Admin User",
                email="admin@certifytrack.com",
                password_hash=hash_password("admin123"),
                role="admin"
            )
            db.add(admin_user)
            print("Created demo admin account: admin@certifytrack.com / admin123")
        
        # Create demo student account
        if not existing_student:
            student_user = User(
                name="Student Demo",
                email="student@certifytrack.com",
                password_hash=hash_password("student123"),
                role="student"
            )
            db.add(student_user)
            print("Created demo student account: student@certifytrack.com / student123")
        
        # Create additional demo accounts
        demo_accounts = [
            {"name": "John Smith", "email": "john.smith@example.com", "password": "password123", "role": "student"},
            {"name": "Jane Doe", "email": "jane.doe@example.com", "password": "password123", "role": "student"},
            {"name": "Prof. Wilson", "email": "prof.wilson@certifytrack.com", "password": "admin123", "role": "admin"}
        ]
        
        for account in demo_accounts:
            existing = db.query(User).filter(User.email == account["email"]).first()
            if not existing:
                user = User(
                    name=account["name"],
                    email=account["email"],
                    password_hash=hash_password(account["password"]),
                    role=account["role"]
                )
                db.add(user)
                print(f"Created demo {account['role']} account: {account['email']} / {account['password']}")
        
        db.commit()
        print("\nDemo accounts created successfully!")
        print("\nYou can now test the application with these accounts:")
        print("Admin: admin@certifytrack.com / admin123")
        print("Student: student@certifytrack.com / student123")
        
    except Exception as e:
        db.rollback()
        print(f"Error creating demo accounts: {e}")
        sys.exit(1)
    finally:
        db.close()

if __name__ == "__main__":
    create_demo_accounts()