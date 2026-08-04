from fastapi_mail import FastMail, MessageSchema, ConnectionConfig
from pydantic import EmailStr

from backend.config import (
    MAIL_USERNAME,
    MAIL_PASSWORD,
    MAIL_FROM,
    MAIL_PORT,
    MAIL_SERVER,
    MAIL_STARTTLS,
    MAIL_SSL_TLS
)

conf = ConnectionConfig(
    MAIL_USERNAME=MAIL_USERNAME,
    MAIL_PASSWORD=MAIL_PASSWORD,
    MAIL_FROM=MAIL_FROM,
    MAIL_PORT=MAIL_PORT,
    MAIL_SERVER=MAIL_SERVER,
    MAIL_STARTTLS=MAIL_STARTTLS,
    MAIL_SSL_TLS=MAIL_SSL_TLS,
    USE_CREDENTIALS=True
)


async def send_appointment_email(
    recipient: EmailStr,
    patient_name: str,
    doctor_name: str,
    appointment_date: str
):
    message = MessageSchema(
        subject="Appointment Confirmation",
        recipients=[recipient],
        body=f"""
AI Hospital Management System

Appointment Confirmed

Patient : {patient_name}

Doctor : {doctor_name}

Date : {appointment_date}

Thank you.
""",
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(message)