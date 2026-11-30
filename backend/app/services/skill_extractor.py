
import re


SKILL_DATABASE = [
    # Programming Languages
    "Python",
    "Java",
    "C",
    "C++",
    "C#",
    "JavaScript",
    "TypeScript",
    "Go",
    "Rust",
    "PHP",
    "Ruby",
    "Kotlin",
    "Swift",

    # Frontend Development
    "HTML",
    "HTML5",
    "CSS",
    "CSS3",
    "React",
    "Next.js",
    "Angular",
    "Vue.js",
    "Tailwind CSS",
    "Bootstrap",
    "Redux",

    # Backend Development
    "Node.js",
    "Express.js",
    "FastAPI",
    "Django",
    "Flask",
    "Spring Boot",
    "REST API",
    "REST APIs",
    "GraphQL",
    "WebSockets",
    "Microservices",

    # Databases
    "SQL",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "SQLite",
    "Redis",
    "Supabase",
    "Firebase",

    # AI / Machine Learning
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Computer Vision",
    "Generative AI",
    "Large Language Models",
    "LLM Applications",
    "RAG",
    "LangChain",
    "LlamaIndex",
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "Hugging Face",
    "OpenAI API",
    "Prompt Engineering",
    "Neural Networks",

    # Data Science
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Data Analysis",
    "Data Visualization",
    "Power BI",
    "Tableau",
    "Statistics",

    # Core Computer Science
    "Data Structures",
    "Algorithms",
    "Data Structures and Algorithms",
    "DSA",
    "Object-Oriented Programming",
    "OOP",
    "Database Management Systems",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",

    # Cloud and DevOps
    "AWS",
    "Azure",
    "Google Cloud",
    "Docker",
    "Kubernetes",
    "CI/CD",
    "Jenkins",
    "GitHub Actions",
    "Linux",

    # Developer Tools
    "Git",
    "GitHub",
    "VS Code",
    "Visual Studio Code",
    "Postman",
    "Eclipse",
    "Jupyter Notebook",

    # Other Technical Skills
    "Geofencing",
    "Leaflet.js",
    "Web Development",
    "Backend Development",
    "Frontend Development",
    "API Development",
]


def extract_skills(resume_text: str) -> list:
    """
    Extract known technical skills from resume text.
    """

    found_skills = []
    normalized_text = resume_text.lower()

    for skill in SKILL_DATABASE:

        pattern = r"(?<!\w)" + re.escape(skill.lower()) + r"(?!\w)"

        if re.search(pattern, normalized_text):
            found_skills.append(skill)

    return found_skills
