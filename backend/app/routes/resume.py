
from fastapi import APIRouter, UploadFile, File, HTTPException

from app.services.resume_parser import (
    extract_text_from_pdf,
    extract_text_from_docx
)

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB


@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):

    filename = (file.filename or "").lower()

    if not filename.endswith((".pdf", ".docx")):
        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX resume files are supported."
        )

    file_content = await file.read(MAX_FILE_SIZE + 1)

    if not file_content:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    if len(file_content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="File size exceeds the 5 MB limit."
        )

    try:
        if filename.endswith(".pdf"):

            if not file_content.startswith(b"%PDF-"):
                raise HTTPException(
                    status_code=400,
                    detail="Invalid PDF file content."
                )

            extracted_text = extract_text_from_pdf(file_content)

        else:

            if not file_content.startswith(b"PK"):
                raise HTTPException(
                    status_code=400,
                    detail="Invalid DOCX file content."
                )

            extracted_text = extract_text_from_docx(file_content)

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to read this resume. Please upload a valid PDF or DOCX file."
        )

    if not extracted_text:
        raise HTTPException(
            status_code=400,
            detail="No readable text found in the uploaded resume."
        )

    return {
        "filename": file.filename,
        "message": "Resume uploaded and parsed successfully.",
        "extracted_text": extracted_text
    }
