from pydantic import BaseModel
from datetime import date, time


class AppointmentCreate(BaseModel):
    patient_name: str
    patient_email: str
    department: str
    doctor_type: str
    appointment_date: date
    appointment_time: time