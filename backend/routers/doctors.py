from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.database import get_db
from backend import schemas, crud
from backend.dependencies import (
    get_current_user,
    admin_required
)

router = APIRouter(
    prefix="/doctors",
    tags=["Doctors"]
)


# ==========================
# CREATE DOCTOR
# Admin only
# ==========================
@router.post("/", response_model=schemas.DoctorResponse)
def create_doctor(
    doctor: schemas.DoctorCreate,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    return crud.create_doctor(
        db=db,
        doctor=doctor
    )


# ==========================
# GET ALL DOCTORS
# Any Logged-in User
# ==========================
@router.get("/", response_model=list[schemas.DoctorResponse])
def get_doctors(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return crud.get_doctors(db)


# ==========================
# GET DOCTOR BY ID
# Any Logged-in User
# ==========================
@router.get("/{doctor_id}", response_model=schemas.DoctorResponse)
def get_doctor(
    doctor_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    doctor = crud.get_doctor(db, doctor_id)

    if doctor is None:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    return doctor


# ==========================
# UPDATE DOCTOR
# Admin only
# ==========================
@router.put("/{doctor_id}", response_model=schemas.DoctorResponse)
def update_doctor(
    doctor_id: int,
    doctor: schemas.DoctorCreate,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    updated_doctor = crud.update_doctor(
        db,
        doctor_id,
        doctor
    )

    if updated_doctor is None:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    return updated_doctor


# ==========================
# DELETE DOCTOR
# Admin only
# ==========================
@router.delete("/{doctor_id}")
def delete_doctor(
    doctor_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    deleted_doctor = crud.delete_doctor(
        db,
        doctor_id
    )

    if deleted_doctor is None:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    return {
        "message": "Doctor deleted successfully"
    }