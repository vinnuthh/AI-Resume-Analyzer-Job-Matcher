
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.resume import router as resume_router
from app.routes.job import router as job_router


app = FastAPI(
    title="AI Resume Analyzer & Job Matcher",
    description="An AI-powered platform for resume analysis and job matching",
    version="1.0.0"
)

# Frontend URL for local development and production
FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:5173"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
   allow_origins=[
    FRONTEND_URL,
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(resume_router)
app.include_router(job_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to AI Resume Analyzer & Job Matcher!",
        "status": "Backend is running successfully"
    }
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "ResumeIQ API"
    }