from pydantic import BaseModel

class PatientCreate(BaseModel):
    name: str
    age: int
    gender: str
    phone: str


class PatientResponse(PatientCreate):
    id: int

    class Config:
        from_attributes = True

class DoctorCreate(BaseModel):
    name: str
    specialization: str
    experience: int
    phone: str
    email: str
    availability: str


class DoctorResponse(DoctorCreate):
    id: int

    class Config:
        from_attributes = True