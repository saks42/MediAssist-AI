from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from app.database.connection import engine
from app.models.user import Base
from app.routes.user_routes import router
from app.routes.symptom_routes import router as symptom_router
from app.routes.recommendation_routes import router as recommendation_router
from app.routes.appointment_routes import router as appointment_router
from app.routes.openai_test_routes import router as openai_test_router


app = FastAPI(title="MediAssist AI")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(router)
app.include_router(symptom_router)
app.include_router(recommendation_router)
app.include_router(appointment_router)
app.include_router(openai_test_router)


@app.get("/")
def home():
    return {
        "message": "MediAssist AI Backend Running 🚀"
    }