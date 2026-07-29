from sqlalchemy.orm import Session
from backend import models, schemas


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