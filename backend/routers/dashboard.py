from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from backend.database import get_db
from backend import models
from backend.dependencies import admin_required

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/summary")
def dashboard_summary(
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    total_patients = db.query(models.Patient).count()

    total_doctors = db.query(models.Doctor).count()

    total_appointments = db.query(
        models.Appointment
    ).count()

    total_ehr_records = db.query(
        models.EHR
    ).count()

    scheduled_appointments = db.query(
        models.Appointment
    ).filter(
        models.Appointment.status == "Scheduled"
    ).count()

    completed_appointments = db.query(
        models.Appointment
    ).filter(
        models.Appointment.status == "Completed"
    ).count()

    cancelled_appointments = db.query(
        models.Appointment
    ).filter(
        models.Appointment.status == "Cancelled"
    ).count()

    return {
        "total_patients": total_patients,
        "total_doctors": total_doctors,
        "total_appointments": total_appointments,
        "total_ehr_records": total_ehr_records,
        "scheduled_appointments": scheduled_appointments,
        "completed_appointments": completed_appointments,
        "cancelled_appointments": cancelled_appointments
    }