
from app.services.ai_feedback import generate_ai_feedback
from app.services.matching_engine import calculate_job_match
from app.services.skill_extractor import extract_skills


resume_text = """
I am a Computer Science student with experience in Python,
Machine Learning, SQL and React.

I have built a machine learning project using Python
and worked with SQL databases.
"""


job_description = """
We are looking for a Junior AI Engineer.

Required skills:
Python, Machine Learning, SQL, Docker, TensorFlow,
Deep Learning and REST API development.
"""


resume_skills = extract_skills(resume_text)

match_result = calculate_job_match(
    resume_text,
    job_description
)


feedback = generate_ai_feedback(
    resume_text=resume_text,
    job_description=job_description,
    resume_skills=resume_skills,
    matched_skills=match_result["matched_skills"],
    missing_skills=match_result["missing_skills"]
)


print("\n========== AI RESUME FEEDBACK ==========\n")

print("Feedback Source:", feedback["feedback_source"])

print("\nResume Skills:", feedback["resume_skill_count"])
print("Matched Skills:", feedback["matched_skill_count"])
print("Missing Skills:", feedback["missing_skill_count"])

if feedback["feedback_source"] == "groq_ai":

    print("\nAI Summary:")
    print(feedback["summary"])

    print("\nStrengths:")
    for item in feedback["strengths"]:
        print("-", item)

    print("\nImprovement Suggestions:")
    for item in feedback["improvement_suggestions"]:
        print("-", item)

    print("\nMissing Skills Guidance:")
    for item in feedback["missing_skills_guidance"]:
        print("-", item)

    print("\nProject Improvements:")
    for item in feedback["project_improvements"]:
        print("-", item)

else:

    print("\nFallback Suggestions:")
    for item in feedback["suggestions"]:
        print("-", item)


print("\n========================================")
