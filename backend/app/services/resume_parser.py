import fitz
from docx import Document
from io import BytesIO


def extract_text_from_pdf(file_content: bytes) -> str:
    text = ""

    pdf_document = fitz.open(
        stream=file_content,
        filetype="pdf"
    )

    for page in pdf_document:
        text += page.get_text()

    pdf_document.close()

    return text.strip()


def extract_text_from_docx(file_content: bytes) -> str:
    document = Document(BytesIO(file_content))

    text = []

    for paragraph in document.paragraphs:
        if paragraph.text.strip():
            text.append(paragraph.text)

    return "\n".join(text).strip()