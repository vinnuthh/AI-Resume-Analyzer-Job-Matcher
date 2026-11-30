
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.skill_extractor import extract_skills
from app.services.matching_engine import calculate_job_match
from app.services.ai_feedback import generate_ai_feedback


router = APIRouter(
    prefix="/job",
    tags=["Job Matching"]
)


class JobMatchRequest(BaseModel):
    resume_text: str = Field(min_length=1)
    job_description: str = Field(min_length=1)


@router.post("/match")
def match_job(request: JobMatchRequest):

    try:
        resume_skills = extract_skills(request.resume_text)

        match_result = calculate_job_match(
            request.resume_text,
            request.job_description
        )

        feedback = generate_ai_feedback(
            resume_text=request.resume_text,
            job_description=request.job_description,
            resume_skills=resume_skills,
            matched_skills=match_result["matched_skills"],
            missing_skills=match_result["missing_skills"]
        )

        return {
            "message": "Job matching completed successfully.",
            "resume_skills": resume_skills,
            "match_analysis": match_result,
            "feedback": feedback
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to complete job matching."
        )
