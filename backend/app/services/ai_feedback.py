
import os
import json

from dotenv import load_dotenv
from groq import Groq


load_dotenv()


def generate_basic_feedback(
    resume_skills: list,
    matched_skills: list,
    missing_skills: list
) -> dict:

    suggestions = []

    if missing_skills:
        suggestions.append(
            "Consider learning or demonstrating these job-required skills: "
            + ", ".join(missing_skills)
        )

    if len(resume_skills) < 5:
        suggestions.append(
            "Add more relevant technical skills to your resume, "
            "provided you genuinely possess them."
        )

    if not matched_skills:
        suggestions.append(
            "Your resume currently has no detected skills matching this job. "
            "Review the job requirements and highlight relevant experience."
        )

    if len(matched_skills) >= 5:
        suggestions.append(
            "Good technical alignment! Highlight your strongest matching "
            "skills in your professional summary and project descriptions."
        )

    if not suggestions:
        suggestions.append(
            "Your resume has a reasonable skills alignment with this job. "
            "Continue improving your project descriptions and achievements."
        )

    return {
        "feedback_source": "rule_based_fallback",
        "resume_skill_count": len(resume_skills),
        "matched_skill_count": len(matched_skills),
        "missing_skill_count": len(missing_skills),
        "suggestions": suggestions
    }


def generate_ai_feedback(
    resume_text: str,
    job_description: str,
    resume_skills: list,
    matched_skills: list,
    missing_skills: list
) -> dict:

    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        return generate_basic_feedback(
            resume_skills,
            matched_skills,
            missing_skills
        )

    try:
        client = Groq(api_key=api_key)

        prompt = f"""
You are an expert technical resume reviewer and career advisor.

Analyze the candidate's resume against the job description.

RESUME:
{resume_text[:12000]}

JOB DESCRIPTION:
{job_description[:8000]}

DETECTED RESUME SKILLS:
{resume_skills}

MATCHED SKILLS:
{matched_skills}

MISSING SKILLS:
{missing_skills}

Provide honest, specific and actionable feedback.

Rules:
1. Never invent qualifications or experience.
2. Never tell the candidate to claim skills they do not possess.
3. Explain strengths based on actual resume evidence.
4. Suggest practical improvements.
5. Recommend projects that demonstrate relevant missing skills.
6. Keep the language clear and professional.

Return a valid JSON object with exactly these keys:
{{
    "summary": "Short overall assessment",
    "strengths": ["strength 1", "strength 2"],
    "improvement_suggestions": ["suggestion 1", "suggestion 2"],
    "missing_skills_guidance": ["guidance 1", "guidance 2"],
    "project_improvements": ["project idea 1", "project idea 2"]
}}
"""

        completion = client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            response_format={"type": "json_object"},
            max_completion_tokens=1200
        )

        ai_result = json.loads(
            completion.choices[0].message.content
        )

        ai_result["feedback_source"] = "groq_ai"
        ai_result["resume_skill_count"] = len(resume_skills)
        ai_result["matched_skill_count"] = len(matched_skills)
        ai_result["missing_skill_count"] = len(missing_skills)

        return ai_result

    except Exception:
        return generate_basic_feedback(
            resume_skills,
            matched_skills,
            missing_skills
        )
