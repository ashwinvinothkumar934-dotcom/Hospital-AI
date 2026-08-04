from sqlalchemy.orm import Session
from backend import models, schemas
from backend.auth import hash_password


# =========================
# PATIENT CRUD
# =========================

def create_patient(db: Session, patient: schemas.PatientCreate):
    db_patient = models.Patient(
        name=patient.name,
        age=patient.age,
        gender=patient.gender,
        phone=patient.phone
    )

    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)

    return db_patient


def get_patients(db):
    return db.query(models.Patient).all()


def get_patient(db, patient_id):
    return db.query(models.Patient).filter(
        models.Patient.id == patient_id
    ).first()


def update_patient(db, patient_id, patient):
    db_patient = db.query(models.Patient).filter(
        models.Patient.id == patient_id
    ).first()

    if db_patient:
        db_patient.name = patient.name
        db_patient.age = patient.age
        db_patient.gender = patient.gender
        db_patient.phone = patient.phone

        db.commit()
        db.refresh(db_patient)

    return db_patient


def delete_patient(db, patient_id):
    patient = db.query(models.Patient).filter(
        models.Patient.id == patient_id
    ).first()

    if patient:
        db.delete(patient)
        db.commit()

    return patient


# =========================
# DOCTOR CRUD
# =========================

def create_doctor(db: Session, doctor: schemas.DoctorCreate):
    db_doctor = models.Doctor(
        name=doctor.name,
        specialization=doctor.specialization,
        experience=doctor.experience,
        phone=doctor.phone,
        email=doctor.email,
        availability=doctor.availability
    )

    db.add(db_doctor)
    db.commit()
    db.refresh(db_doctor)

    return db_doctor


def get_doctors(db):
    return db.query(models.Doctor).all()


def get_doctor(db, doctor_id):
    return db.query(models.Doctor).filter(
        models.Doctor.id == doctor_id
    ).first()


def update_doctor(db, doctor_id, doctor):
    db_doctor = db.query(models.Doctor).filter(
        models.Doctor.id == doctor_id
    ).first()

    if db_doctor:
        db_doctor.name = doctor.name
        db_doctor.specialization = doctor.specialization
        db_doctor.experience = doctor.experience
        db_doctor.phone = doctor.phone
        db_doctor.email = doctor.email
        db_doctor.availability = doctor.availability

        db.commit()
        db.refresh(db_doctor)

    return db_doctor


def delete_doctor(db, doctor_id):
    doctor = db.query(models.Doctor).filter(
        models.Doctor.id == doctor_id
    ).first()

    if doctor:
        db.delete(doctor)
        db.commit()

    return doctor


# =========================
# APPOINTMENT CRUD
# =========================

def create_appointment(
    db: Session,
    appointment: schemas.AppointmentCreate
):
    db_appointment = models.Appointment(
        patient_id=appointment.patient_id,
        doctor_id=appointment.doctor_id,
        appointment_date=appointment.appointment_date,
        reason=appointment.reason,
        status=appointment.status
    )

    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)

    return db_appointment


def get_appointments(db):
    return db.query(models.Appointment).all()


def get_appointment(db, appointment_id):
    return db.query(models.Appointment).filter(
        models.Appointment.id == appointment_id
    ).first()


def update_appointment(
    db,
    appointment_id,
    appointment
):
    db_appointment = db.query(models.Appointment).filter(
        models.Appointment.id == appointment_id
    ).first()

    if db_appointment:
        db_appointment.patient_id = appointment.patient_id
        db_appointment.doctor_id = appointment.doctor_id
        db_appointment.appointment_date = appointment.appointment_date
        db_appointment.reason = appointment.reason
        db_appointment.status = appointment.status

        db.commit()
        db.refresh(db_appointment)

    return db_appointment


def delete_appointment(db, appointment_id):
    appointment = db.query(models.Appointment).filter(
        models.Appointment.id == appointment_id
    ).first()

    if appointment:
        db.delete(appointment)
        db.commit()

    return appointment

# =========================
# EHR CRUD
# =========================

def create_ehr(db: Session, ehr: schemas.EHRCreate):
    db_ehr = models.EHR(
        patient_id=ehr.patient_id,
        doctor_id=ehr.doctor_id,
        diagnosis=ehr.diagnosis,
        prescription=ehr.prescription,
        lab_results=ehr.lab_results,
        doctor_notes=ehr.doctor_notes,
        visit_date=ehr.visit_date
    )

    db.add(db_ehr)
    db.commit()
    db.refresh(db_ehr)

    return db_ehr


def get_ehrs(db):
    return db.query(models.EHR).all()


def get_ehr(db, ehr_id):
    return db.query(models.EHR).filter(
        models.EHR.id == ehr_id
    ).first()


def update_ehr(db, ehr_id, ehr):
    db_ehr = db.query(models.EHR).filter(
        models.EHR.id == ehr_id
    ).first()

    if db_ehr:
        db_ehr.patient_id = ehr.patient_id
        db_ehr.doctor_id = ehr.doctor_id
        db_ehr.diagnosis = ehr.diagnosis
        db_ehr.prescription = ehr.prescription
        db_ehr.lab_results = ehr.lab_results
        db_ehr.doctor_notes = ehr.doctor_notes
        db_ehr.visit_date = ehr.visit_date

        db.commit()
        db.refresh(db_ehr)

    return db_ehr


def delete_ehr(db, ehr_id):
    ehr = db.query(models.EHR).filter(
        models.EHR.id == ehr_id
    ).first()

    if ehr:
        db.delete(ehr)
        db.commit()

    return ehr

# =========================
# USER CRUD
# =========================

from backend.auth import hash_password


def create_user(db: Session, user: schemas.UserRegister):
    db_user = models.User(
        username=user.username,
        email=user.email,
        hashed_password=hash_password(user.password),
        role=user.role
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user


def get_user_by_username(db: Session, username: str):
    return (
        db.query(models.User)
        .filter(models.User.username == username)
        .first()
    )


def get_user_by_email(db: Session, email: str):
    return (
        db.query(models.User)
        .filter(models.User.email == email)
        .first()
    )

# =========================
# PRESCRIPTION CRUD
# =========================

def create_prescription(
    db: Session,
    prescription: schemas.PrescriptionCreate
):
    db_prescription = models.Prescription(
        patient_id=prescription.patient_id,
        doctor_id=prescription.doctor_id,
        diagnosis=prescription.diagnosis,
        medicines=prescription.medicines,
        dosage=prescription.dosage,
        notes=prescription.notes,
        prescribed_date=prescription.prescribed_date
    )

    db.add(db_prescription)
    db.commit()
    db.refresh(db_prescription)

    return db_prescription


def get_prescriptions(db):
    return db.query(models.Prescription).all()


def get_prescription(db, prescription_id):
    return (
        db.query(models.Prescription)
        .filter(models.Prescription.id == prescription_id)
        .first()
    )


def update_prescription(
    db,
    prescription_id,
    prescription
):
    db_prescription = (
        db.query(models.Prescription)
        .filter(models.Prescription.id == prescription_id)
        .first()
    )

    if db_prescription:
        db_prescription.patient_id = prescription.patient_id
        db_prescription.doctor_id = prescription.doctor_id
        db_prescription.diagnosis = prescription.diagnosis
        db_prescription.medicines = prescription.medicines
        db_prescription.dosage = prescription.dosage
        db_prescription.notes = prescription.notes
        db_prescription.prescribed_date = prescription.prescribed_date

        db.commit()
        db.refresh(db_prescription)

    return db_prescription


def delete_prescription(db, prescription_id):
    prescription = (
        db.query(models.Prescription)
        .filter(models.Prescription.id == prescription_id)
        .first()
    )

    if prescription:
        db.delete(prescription)
        db.commit()

    return prescription

# ==========================
# Patient Medical History
# ==========================

def get_patient_history(db: Session, patient_id: int):
    patient = db.query(models.Patient).filter(
        models.Patient.id == patient_id
    ).first()

    if not patient:
        return None

    appointments = db.query(models.Appointment).filter(
        models.Appointment.patient_id == patient_id
    ).all()

    ehr_records = db.query(models.EHR).filter(
        models.EHR.patient_id == patient_id
    ).all()

    prescriptions = db.query(models.Prescription).filter(
        models.Prescription.patient_id == patient_id
    ).all()

    return {
        "patient": patient,
        "appointments": appointments,
        "ehr_records": ehr_records,
        "prescriptions": prescriptions
    }