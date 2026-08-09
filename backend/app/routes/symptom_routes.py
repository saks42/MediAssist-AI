from fastapi import APIRouter
from app.schemas.symptom_schema import SymptomRequest

router = APIRouter()


@router.post("/symptoms")
def submit_symptoms(data: SymptomRequest):

    return {
        "message": "Symptoms received successfully",
        "symptoms": data.symptoms,
        "age": data.age,
        "gender": data.gender
    }