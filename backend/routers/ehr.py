from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.database import get_db
from backend import crud, schemas
from backend.dependencies import (
    get_current_user,
    doctor_required,
    admin_required
)

router = APIRouter(
    prefix="/ehr",
    tags=["EHR"]
)


# ==========================
# CREATE EHR
# Doctor & Admin only
# ==========================
@router.post("/", response_model=schemas.EHRResponse)
def create_ehr(
    ehr: schemas.EHRCreate,
    db: Session = Depends(get_db),
    current_user=Depends(doctor_required)
):
    patient = crud.get_patient(db, ehr.patient_id)

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    doctor = crud.get_doctor(db, ehr.doctor_id)

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    return crud.create_ehr(db, ehr)


# ==========================
# GET ALL EHR
# Doctor & Admin only
# ==========================
@router.get("/", response_model=list[schemas.EHRResponse])
def get_ehrs(
    db: Session = Depends(get_db),
    current_user=Depends(doctor_required)
):
    return crud.get_ehrs(db)


# ==========================
# GET EHR BY ID
# Doctor & Admin only
# ==========================
@router.get("/{ehr_id}", response_model=schemas.EHRResponse)
def get_ehr(
    ehr_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(doctor_required)
):
    ehr = crud.get_ehr(db, ehr_id)

    if not ehr:
        raise HTTPException(
            status_code=404,
            detail="EHR record not found"
        )

    return ehr


# ==========================
# UPDATE EHR
# Doctor & Admin only
# ==========================
@router.put(
    "/{ehr_id}",
    response_model=schemas.EHRResponse
)
def update_ehr(
    ehr_id: int,
    ehr: schemas.EHRCreate,
    db: Session = Depends(get_db),
    current_user=Depends(doctor_required)
):
    patient = crud.get_patient(
        db,
        ehr.patient_id
    )

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    doctor = crud.get_doctor(
        db,
        ehr.doctor_id
    )

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    updated_ehr = crud.update_ehr(
        db,
        ehr_id,
        ehr
    )

    if not updated_ehr:
        raise HTTPException(
            status_code=404,
            detail="EHR record not found"
        )

    return updated_ehr


# ==========================
# DELETE EHR
# Admin only
# ==========================
@router.delete("/{ehr_id}")
def delete_ehr(
    ehr_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    ehr = crud.delete_ehr(
        db,
        ehr_id
    )

    if not ehr:
        raise HTTPException(
            status_code=404,
            detail="EHR record not found"
        )

    return {
        "message": "EHR record deleted successfully"
    }