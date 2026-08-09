import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

api_key = os.getenv("OLLAMA_API_KEY")

if not api_key:
    raise Exception("OLLAMA_API_KEY is missing in .env")

client = OpenAI(
    base_url="https://ollama.com/v1",
    api_key=api_key
)


def generate_ai_guidance(symptoms, department, doctor_type):

    symptoms_text = ", ".join(symptoms)

    prompt = f"""
You are MediAssist AI, a healthcare information assistant.

Patient symptoms:
{symptoms_text}

Recommended department:
{department}

Recommended doctor type:
{doctor_type}

Give a short general healthcare explanation.
Do not diagnose.
Do not prescribe medicines.
Do not claim certainty.
"""

    response = client.chat.completions.create(
        model="gpt-oss:20b",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content