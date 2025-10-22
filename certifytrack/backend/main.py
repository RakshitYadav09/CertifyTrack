from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
import uvicorn
import os

from database import get_db, create_tables
from routes import users, activities, certificates

# Create tables
create_tables()

app = FastAPI(title="CertifyTrack API", version="1.0.0")

# CORS middleware
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url, "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for certificates
certificates_path = os.path.join(os.path.dirname(__file__), "certificates")
os.makedirs(certificates_path, exist_ok=True)
app.mount("/certificates", StaticFiles(directory=certificates_path), name="certificates")

# Include routers
app.include_router(users.router, prefix="/api")
app.include_router(activities.router, prefix="/api")
app.include_router(certificates.router, prefix="/api")

@app.get("/")
async def root():
    return {"message": "CertifyTrack API is running!"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)