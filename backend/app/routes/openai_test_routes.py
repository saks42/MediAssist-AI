from fastapi import APIRouter
from app.services.openai_service import generate_ai_guidance

router = APIRouter()


@router.get("/test-openai")
def test_openai():

    result = generate_ai_guidance(
        symptoms=["fever", "cough"],
        department="General Medicine",
        doctor_type="General Physician"
    )

    return {
        "message": "Ollama Cloud is working",
        "ai_guidance": result
    }