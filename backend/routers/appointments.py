from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.database import get_db
from backend import crud, schemas
from backend.dependencies import (
    get_current_user,
    staff_required,
    admin_required
)

router = APIRouter(
    prefix="/appointments",
    tags=["Appointments"]
)


# ==========================
# CREATE APPOINTMENT
# Staff & Admin only
# ==========================
@router.post("/", response_model=schemas.AppointmentResponse)
def create_appointment(
    appointment: schemas.AppointmentCreate,
    db: Session = Depends(get_db),
    current_user=Depends(staff_required)
):
    patient = crud.get_patient(db, appointment.patient_id)

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    doctor = crud.get_doctor(db, appointment.doctor_id)

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    return crud.create_appointment(db, appointment)


# ==========================
# GET ALL APPOINTMENTS
# Any Logged-in User
# ==========================
@router.get("/", response_model=list[schemas.AppointmentResponse])
def get_appointments(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return crud.get_appointments(db)


# ==========================
# GET APPOINTMENT BY ID
# Any Logged-in User
# ==========================
@router.get("/{appointment_id}", response_model=schemas.AppointmentResponse)
def get_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    appointment = crud.get_appointment(
        db,
        appointment_id
    )

    if not appointment:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    return appointment


# ==========================
# UPDATE APPOINTMENT
# Staff & Admin only
# ==========================
@router.put(
    "/{appointment_id}",
    response_model=schemas.AppointmentResponse
)
def update_appointment(
    appointment_id: int,
    appointment: schemas.AppointmentCreate,
    db: Session = Depends(get_db),
    current_user=Depends(staff_required)
):
    patient = crud.get_patient(
        db,
        appointment.patient_id
    )

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    doctor = crud.get_doctor(
        db,
        appointment.doctor_id
    )

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    updated_appointment = crud.update_appointment(
        db,
        appointment_id,
        appointment
    )

    if not updated_appointment:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    return updated_appointment


# ==========================
# DELETE APPOINTMENT
# Admin only
# ==========================
@router.delete("/{appointment_id}")
def delete_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    appointment = crud.delete_appointment(
        db,
        appointment_id
    )

    if not appointment:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    return {
        "message": "Appointment deleted successfully"
    }