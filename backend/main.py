from fastapi import FastAPI
from backend.database import engine, Base
from backend import models
from backend.routers import patients,doctors

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Hospital Management System"
)

app.include_router(patients.router)
app.include_router(doctors.router)

@app.get("/")
def home():
    return {
        "message": "Welcome to AI Hospital Management System"
    }