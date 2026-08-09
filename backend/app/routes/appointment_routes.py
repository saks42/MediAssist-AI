from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.appointment import Appointment
from app.schemas.appointment_schema import AppointmentCreate

router = APIRouter()


# =========================
# BOOK APPOINTMENT
# =========================

@router.post("/appointments")
def book_appointment(
    data: AppointmentCreate,
    db: Session = Depends(get_db)
):
    appointment = Appointment(
        patient_name=data.patient_name,
        patient_email=data.patient_email,
        department=data.department,
        doctor_type=data.doctor_type,
        appointment_date=data.appointment_date,
        appointment_time=data.appointment_time,
        status="Booked"
    )

    db.add(appointment)
    db.commit()
    db.refresh(appointment)

    return {
        "message": "Appointment booked successfully",
        "appointment_id": appointment.id,
        "status": appointment.status
    }


# =========================
# GET MY APPOINTMENTS
# =========================

@router.get("/appointments")
def get_appointments(
    email: str,
    db: Session = Depends(get_db)
):
    appointments = (
        db.query(Appointment)
        .filter(Appointment.patient_email == email)
        .order_by(Appointment.id.desc())
        .all()
    )

    return {
        "appointments": [
            {
                "id": appointment.id,
                "patient_name": appointment.patient_name,
                "patient_email": appointment.patient_email,
                "department": appointment.department,
                "doctor_type": appointment.doctor_type,
                "appointment_date": str(
                    appointment.appointment_date
                ),
                "appointment_time": str(
                    appointment.appointment_time
                ),
                "status": appointment.status
            }
            for appointment in appointments
        ]
    }