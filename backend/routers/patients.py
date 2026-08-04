from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.database import get_db
from backend import schemas, crud
from backend.dependencies import (
    get_current_user,
    staff_required,
    admin_required
)

router = APIRouter(
    prefix="/patients",
    tags=["Patients"]
)


# ==========================
# CREATE PATIENT
# Staff & Admin only
# ==========================
@router.post("/", response_model=schemas.PatientResponse)
def create_patient(
    patient: schemas.PatientCreate,
    db: Session = Depends(get_db),
    current_user=Depends(staff_required)
):
    return crud.create_patient(
        db=db,
        patient=patient
    )


# ==========================
# GET ALL PATIENTS
# Any Logged-in User
# ==========================
@router.get("/", response_model=list[schemas.PatientResponse])
def get_patients(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return crud.get_patients(db)


# ==========================
# GET PATIENT MEDICAL HISTORY
# Any Logged-in User
# ==========================
@router.get(
    "/history/{patient_id}",
    response_model=schemas.PatientHistory
)
def get_patient_history(
    patient_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    history = crud.get_patient_history(
        db,
        patient_id
    )

    if history is None:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    return history


# ==========================
# GET ONE PATIENT
# Any Logged-in User
# ==========================
@router.get("/{patient_id}", response_model=schemas.PatientResponse)
def get_patient(
    patient_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    patient = crud.get_patient(db, patient_id)

    if patient is None:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    return patient


# ==========================
# UPDATE PATIENT
# Staff & Admin only
# ==========================
@router.put("/{patient_id}", response_model=schemas.PatientResponse)
def update_patient(
    patient_id: int,
    patient: schemas.PatientCreate,
    db: Session = Depends(get_db),
    current_user=Depends(staff_required)
):
    updated_patient = crud.update_patient(
        db,
        patient_id,
        patient
    )

    if updated_patient is None:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    return updated_patient


# ==========================
# DELETE PATIENT
# Admin only
# ==========================
@router.delete("/{patient_id}")
def delete_patient(
    patient_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    deleted_patient = crud.delete_patient(
        db,
        patient_id
    )

    if deleted_patient is None:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    return {
        "message": "Patient deleted successfully"
    }