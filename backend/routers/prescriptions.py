from fastapi.responses import FileResponse
import os

from backend.pdf.pdf_generator import generate_prescription_pdf
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.database import SessionLocal
from backend import schemas, crud

router = APIRouter(
    prefix="/prescriptions",
    tags=["Prescriptions"]
)


# Database Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Create Prescription
@router.post("/", response_model=schemas.PrescriptionResponse)
def create_prescription(
    prescription: schemas.PrescriptionCreate,
    db: Session = Depends(get_db)
):
    return crud.create_prescription(db, prescription)


# Get All Prescriptions
@router.get("/", response_model=list[schemas.PrescriptionResponse])
def get_prescriptions(db: Session = Depends(get_db)):
    return crud.get_prescriptions(db)


# Get Prescription by ID
@router.get("/{prescription_id}", response_model=schemas.PrescriptionResponse)
def get_prescription(
    prescription_id: int,
    db: Session = Depends(get_db)
):
    prescription = crud.get_prescription(db, prescription_id)

    if not prescription:
        raise HTTPException(
            status_code=404,
            detail="Prescription not found"
        )

    return prescription


# Update Prescription
@router.put("/{prescription_id}", response_model=schemas.PrescriptionResponse)
def update_prescription(
    prescription_id: int,
    prescription: schemas.PrescriptionUpdate,
    db: Session = Depends(get_db)
):
    updated = crud.update_prescription(
        db,
        prescription_id,
        prescription
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Prescription not found"
        )

    return updated


# Delete Prescription
@router.delete("/{prescription_id}")
def delete_prescription(
    prescription_id: int,
    db: Session = Depends(get_db)
):
    deleted = crud.delete_prescription(
        db,
        prescription_id
    )

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Prescription not found"
        )

    return {
        "message": "Prescription deleted successfully"
    }

# ==========================
# DOWNLOAD PRESCRIPTION PDF
# ==========================

@router.get("/pdf/{prescription_id}")
def download_prescription_pdf(
    prescription_id: int,
    db: Session = Depends(get_db)
):
    prescription = crud.get_prescription(
        db,
        prescription_id
    )

    if prescription is None:
        raise HTTPException(
            status_code=404,
            detail="Prescription not found"
        )

    os.makedirs("generated_pdfs", exist_ok=True)

    filename = f"generated_pdfs/prescription_{prescription_id}.pdf"

    generate_prescription_pdf(
        prescription,
        filename
    )

    return FileResponse(
        path=filename,
        filename=f"Prescription_{prescription_id}.pdf",
        media_type="application/pdf"
    )