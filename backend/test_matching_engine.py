
from app.services.matching_engine import calculate_job_match

resume = """
I know DSA, OOP, REST APIs, Python and React.
"""

job_description = """
Requirements:
Data Structures and Algorithms,
Object-Oriented Programming,
REST API, Python and Docker.
"""

result = calculate_job_match(resume, job_description)

print("\n========== JOB MATCH RESULTS ==========\n")

print("Match Percentage:", result["match_percentage"], "%")

print("\nMatched Skills:")
for skill in result["matched_skills"]:
    print("✔", skill)

print("\nMissing Skills:")
for skill in result["missing_skills"]:
    print("✘", skill)

print("\nMessage:", result["message"])

print("\n=======================================")
