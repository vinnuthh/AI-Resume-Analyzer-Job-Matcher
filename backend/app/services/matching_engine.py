
from app.services.skill_extractor import extract_skills


# Map alternative skill names to one standard name
SKILL_ALIASES = {
    "DSA": "Data Structures and Algorithms",
    "Data Structures": "Data Structures and Algorithms",
    "Algorithms": "Data Structures and Algorithms",
    "OOP": "Object-Oriented Programming",
    "DBMS": "Database Management Systems",
    "REST APIs": "REST API",
    "HTML5": "HTML",
    "CSS3": "CSS",
    "LLM Applications": "Large Language Models",
    "VS Code": "Visual Studio Code",
}


def normalize_skills(skills: list) -> set:
    normalized = set()

    for skill in skills:
        standard_skill = SKILL_ALIASES.get(skill, skill)
        normalized.add(standard_skill)

    return normalized


def calculate_job_match(resume_text: str, job_description: str) -> dict:
    """
    Compare normalized resume skills against job requirements.
    """

    # Extract original skills
    extracted_resume_skills = extract_skills(resume_text)
    extracted_required_skills = extract_skills(job_description)

    # Normalize skill names
    resume_skills = normalize_skills(extracted_resume_skills)
    required_skills = normalize_skills(extracted_required_skills)

    if not required_skills:
        return {
            "match_percentage": 0,
            "matched_skills": [],
            "missing_skills": [],
            "message": "No recognizable technical skills found in the job description."
        }

    # Find matched and missing skills
    matched_skills = sorted(resume_skills.intersection(required_skills))
    missing_skills = sorted(required_skills - resume_skills)

    # Calculate match percentage
    match_percentage = round(
        (len(matched_skills) / len(required_skills)) * 100,
        2
    )

    return {
        "match_percentage": match_percentage,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "message": "Job compatibility analysis completed successfully."
    }
