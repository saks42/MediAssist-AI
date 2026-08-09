from fastapi import APIRouter

from app.schemas.symptom_schema import SymptomRequest
from app.services.recommendation_service import get_recommendation
from app.services.openai_service import generate_ai_guidance

router = APIRouter()


@router.post("/recommend")
def recommend(data: SymptomRequest):

    recommendation = get_recommendation(data.symptoms)

    ai_guidance = generate_ai_guidance(
        symptoms=data.symptoms,
        department=recommendation["department"],
        doctor_type=recommendation["doctor_type"]
    )

    return {
        "message": "AI recommendation generated successfully",
        "recommendation": recommendation,
        "ai_guidance": ai_guidance
    }