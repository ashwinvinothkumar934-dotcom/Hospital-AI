from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.database import engine, Base
from backend import models
from backend.routers import (
    patients,
    doctors,
    appointments,
    ehr,
    prescriptions,
    auth,
    dashboard,
    ai
)

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Hospital Management System",
    version="1.0.0",
    description="AI-Powered Hospital Management and Diagnostics System"
)

# ==========================================
# CORS Middleware (Allows React Frontend)
# ==========================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================================
# Include Routers
# ==========================================
app.include_router(auth.router)
app.include_router(patients.router)
app.include_router(doctors.router)
app.include_router(appointments.router)
app.include_router(ehr.router)
app.include_router(prescriptions.router)
app.include_router(dashboard.router)
app.include_router(ai.router)

# ==========================================
# Home Route
# ==========================================
@app.get("/")
def home():
    return {
        "message": "Welcome to AI Hospital Management System",
        "status": "Running Successfully"
    }