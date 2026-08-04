from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    ForeignKey,
    Boolean
)
from sqlalchemy.orm import relationship

from backend.database import Base


# ---------------------------
# Patient Model
# ---------------------------
class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String, nullable=False)
    phone = Column(String, nullable=False)

    appointments = relationship(
        "Appointment",
        back_populates="patient"
    )

    ehr_records = relationship(
        "EHR",
        back_populates="patient"
    )

    prescriptions = relationship(
        "Prescription",
        back_populates="patient"
    )


# ---------------------------
# Doctor Model
# ---------------------------
class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    specialization = Column(String, nullable=False)
    experience = Column(Integer, nullable=False)
    phone = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    availability = Column(String, nullable=False)

    appointments = relationship(
        "Appointment",
        back_populates="doctor"
    )

    ehr_records = relationship(
        "EHR",
        back_populates="doctor"
    )

    prescriptions = relationship(
        "Prescription",
        back_populates="doctor"
    )


# ---------------------------
# Appointment Model
# ---------------------------
class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(
        Integer,
        ForeignKey("patients.id"),
        nullable=False
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.id"),
        nullable=False
    )

    appointment_date = Column(
        DateTime,
        nullable=False
    )

    reason = Column(
        String,
        nullable=False
    )

    status = Column(
        String,
        default="Scheduled"
    )

    patient = relationship(
        "Patient",
        back_populates="appointments"
    )

    doctor = relationship(
        "Doctor",
        back_populates="appointments"
    )


# ---------------------------
# Electronic Health Record Model
# ---------------------------
class EHR(Base):
    __tablename__ = "ehr"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(
        Integer,
        ForeignKey("patients.id"),
        nullable=False
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.id"),
        nullable=False
    )

    diagnosis = Column(
        String,
        nullable=False
    )

    prescription = Column(
        String,
        nullable=False
    )

    lab_results = Column(
        String,
        nullable=True
    )

    doctor_notes = Column(
        String,
        nullable=True
    )

    visit_date = Column(
        DateTime,
        nullable=False
    )

    patient = relationship(
        "Patient",
        back_populates="ehr_records"
    )

    doctor = relationship(
        "Doctor",
        back_populates="ehr_records"
    )


# ---------------------------
# Prescription Model
# ---------------------------
class Prescription(Base):
    __tablename__ = "prescriptions"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(
        Integer,
        ForeignKey("patients.id"),
        nullable=False
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.id"),
        nullable=False
    )

    diagnosis = Column(
        String,
        nullable=False
    )

    medicines = Column(
        String,
        nullable=False
    )

    dosage = Column(
        String,
        nullable=False
    )

    notes = Column(
        String,
        nullable=True
    )

    prescribed_date = Column(
        DateTime,
        nullable=False
    )

    patient = relationship(
        "Patient",
        back_populates="prescriptions"
    )

    doctor = relationship(
        "Doctor",
        back_populates="prescriptions"
    )


# ---------------------------
# User Model (Authentication)
# ---------------------------
class User(Base):
    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    username = Column(
        String,
        unique=True,
        index=True,
        nullable=False
    )

    email = Column(
        String,
        unique=True,
        index=True,
        nullable=False
    )

    hashed_password = Column(
        String,
        nullable=False
    )

    role = Column(
        String,
        default="staff",
        nullable=False
    )

    is_active = Column(
        Boolean,
        default=True,
        nullable=False
    )