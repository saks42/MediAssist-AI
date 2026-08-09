from sqlalchemy import Column, Integer, String, Date, Time
from app.database.connection import Base


class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)

    patient_name = Column(String(100), nullable=False)

    patient_email = Column(String(100), nullable=False)

    department = Column(String(100), nullable=False)

    doctor_type = Column(String(100), nullable=False)

    appointment_date = Column(Date, nullable=False)

    appointment_time = Column(Time, nullable=False)

    status = Column(String(30), default="Booked")