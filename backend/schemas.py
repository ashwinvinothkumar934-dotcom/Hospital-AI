from pydantic import BaseModel, EmailStr
from datetime import datetime


# ----------------------------
# Patient Schemas
# ----------------------------
class PatientBase(BaseModel):
    name: str
    age: int
    gender: str
    phone: str


class PatientCreate(PatientBase):
    pass


class PatientResponse(PatientBase):
    id: int

    class Config:
        from_attributes = True


# ----------------------------
# Doctor Schemas
# ----------------------------
class DoctorBase(BaseModel):
    name: str
    specialization: str
    experience: int
    phone: str
    email: EmailStr
    availability: str


class DoctorCreate(DoctorBase):
    pass


class DoctorResponse(DoctorBase):
    id: int

    class Config:
        from_attributes = True


# ----------------------------
# Appointment Schemas
# ----------------------------
class AppointmentBase(BaseModel):
    patient_id: int
    doctor_id: int
    appointment_date: datetime
    reason: str
    status: str = "Scheduled"


class AppointmentCreate(AppointmentBase):
    pass


class AppointmentResponse(AppointmentBase):
    id: int

    class Config:
        from_attributes = True


# ----------------------------
# EHR Schemas
# ----------------------------
class EHRBase(BaseModel):
    patient_id: int
    doctor_id: int
    diagnosis: str
    prescription: str
    lab_results: str | None = None
    doctor_notes: str | None = None
    visit_date: datetime


class EHRCreate(EHRBase):
    pass


class EHRResponse(EHRBase):
    id: int

    class Config:
        from_attributes = True


# ----------------------------
# User Schemas
# ----------------------------
class UserRegister(BaseModel):
    username: str
    email: EmailStr
    password: str
    role: str = "staff"


class UserLogin(BaseModel):
    username: str
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    role: str
    is_active: bool

    class Config:
        from_attributes = True


# ----------------------------
# Token Schema
# ----------------------------
class Token(BaseModel):
    access_token: str
    token_type: str