import fitz

from app.services.resume_parser import (
    extract_text_from_pdf,
    extract_text_from_docx
)

# Create a sample PDF
pdf = fitz.open()
page = pdf.new_page()

page.insert_text(
    (50, 50),
    "John Doe\n"
    "Email: john@example.com\n"
    "Skills: Python, Machine Learning, FastAPI, SQL\n"
    "Project: AI-powered Resume Analyzer"
)

pdf_bytes = pdf.tobytes()
pdf.close()

# Extract PDF text
extracted_text = extract_text_from_pdf(pdf_bytes)

print("\n========== EXTRACTED PDF TEXT ==========\n")
print(extracted_text)
print("\n========================================")