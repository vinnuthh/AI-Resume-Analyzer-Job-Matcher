# ResumeIQ – AI-Powered Resume Analyzer & Job Matcher

ResumeIQ is a full-stack AI-powered application designed to help job seekers analyze their resumes, compare their skills against job descriptions, and receive AI-generated suggestions to improve their resume relevance.

## 🚀 Live Demo

- **Frontend:** https://resumeiq-frontend-opal.vercel.app
- **Backend API:** https://ai-resume-analyzer-job-matcher-0keb.onrender.com

## ✨ Features

- **Resume Upload:** Upload resumes in PDF and DOCX formats.
- **Resume Parsing:** Extract text from uploaded resumes.
- **Skill Extraction:** Identify relevant technical skills from resume content.
- **Job Matching:** Compare extracted resume skills with job description requirements.
- **Match Percentage:** Calculate skill-based compatibility between resumes and job descriptions.
- **Missing Skills Analysis:** Identify skills present in the job description but missing from the resume.
- **AI-Powered Feedback:** Generate personalized resume improvement suggestions using an LLM.
- **Interactive UI:** User-friendly React interface with real-time analysis feedback.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python, JavaScript |
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | FastAPI |
| AI / Generative AI | Groq API, LLM Integration |
| NLP | Text Processing, Skill Extraction |
| Document Processing | PyMuPDF, python-docx |
| API | REST APIs |
| Version Control | Git, GitHub |
| Deployment | Vercel, Render |

## 🏗️ System Architecture

```text
             USER
               |
               v
       REACT FRONTEND
               |
               v
        FASTAPI BACKEND
               |
       +-------+--------+
       |                |
       v                v
 RESUME PARSER     JOB DESCRIPTION
       |                |
       v                v
 TEXT EXTRACTION   SKILL ANALYSIS
       |                |
       +-------+--------+
               |
               v
       SKILL MATCHING ENGINE
               |
               v
        GROQ LLM API
               |
               v
       AI FEEDBACK GENERATION
               |
               v
        ANALYSIS RESULTS
               |
               v
        REACT FRONTEND
```

## ⚙️ How It Works

1. The user uploads a resume in PDF or DOCX format.
2. The FastAPI backend extracts text from the uploaded document.
3. The skill extraction module identifies relevant skills.
4. The user provides a target job description.
5. The matching engine compares resume skills against job requirements.
6. The application calculates a skill-based match percentage and identifies missing skills.
7. The Groq LLM generates feedback and suggestions for improving resume relevance.
8. The results are displayed through the React frontend.

## 📂 Project Structure

```text
AI-Resume-Analyzer/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   ├── resume.py
│   │   │   └── job.py
│   │   │
│   │   ├── services/
│   │   │   ├── resume_parser.py
│   │   │   ├── skill_extractor.py
│   │   │   ├── matching_engine.py
│   │   │   └── ai_feedback.py
│   │   │
│   │   └── database/
│   │
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── .env
└── README.md
```

## 💻 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/vinnuthh/AI-Resume-Analyzer-Job-Matcher.git

cd AI-Resume-Analyzer
```

### 2. Backend Setup

Create and activate a Python virtual environment:

```bash
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
cd backend

pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Keep your API key private. Never commit your `.env` file to GitHub.

### 4. Start the Backend

From the backend directory:

```bash
uvicorn main:app --reload
```

Backend runs at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Backend health check |
| POST | `/resume/upload` | Upload and parse a resume |
| POST | `/job/match` | Analyze resume against a job description |

## 🧠 AI & NLP Implementation

ResumeIQ combines traditional text-processing techniques with Generative AI.

**1. Resume Parsing**

Extracts textual content from PDF and DOCX documents.

**2. Skill Extraction**

Identifies relevant skills from the extracted resume text.

**3. Skill-Based Matching**

Compares resume skills with job description requirements and calculates a match percentage.

**4. LLM-Based Feedback**

Uses the Groq API with the `openai/gpt-oss-120b` model to generate resume analysis and improvement suggestions.

## 🔮 Future Enhancements

- Semantic resume-job matching using sentence embeddings.
- Vector similarity search using cosine similarity.
- Machine learning-based candidate ranking.
- Resume history and user authentication.
- Database integration for storing analysis results.
- Support for multiple job descriptions.
- Advanced ATS-oriented resume analysis.

## 👨‍💻 Developer

**Vinuth Kumar**

Computer Science Engineering Student

Interested in Artificial Intelligence, Machine Learning, Generative AI and Full-Stack Development.

## 📌 Project Status

Developed as a practical full-stack AI project demonstrating resume parsing, skill-based job matching, LLM integration and web application deployment.

---

**ResumeIQ – Making Resume Analysis Smarter with AI.**