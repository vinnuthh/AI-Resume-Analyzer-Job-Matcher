
from app.services.skill_extractor import extract_skills

sample_resume = """
I have experience in Python, Java, C++, JavaScript,
Machine Learning, Deep Learning and Generative AI.

I have worked with React, Node.js, Express.js,
FastAPI, REST APIs and WebSockets.

My database knowledge includes SQL, MySQL,
PostgreSQL and MongoDB.

I understand Data Structures and Algorithms,
DSA, Object-Oriented Programming, OOP,
DBMS and Operating Systems.

I have also used LangChain, RAG, TensorFlow,
PyTorch, GitHub, Docker, AWS and Linux.
"""

skills = extract_skills(sample_resume)

print("\n========== DETECTED SKILLS ==========\n")

for skill in skills:
    print("✔", skill)

print("\nTotal skills detected:", len(skills))
print("\n====================================")
