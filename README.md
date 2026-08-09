# 🩺 MediAssist AI

MediAssist AI is an AI-assisted healthcare guidance platform that helps users understand their symptoms, identify the appropriate medical department and doctor type, and manage healthcare appointments.

## ✨ Features

- User Registration and Login
- Secure session persistence
- Healthcare Dashboard
- AI-assisted symptom analysis
- Medical department recommendation
- Doctor type recommendation
- Suggested medical tests
- AI-generated general healthcare guidance
- Appointment booking
- Appointment history
- Browser navigation support
- Logout functionality

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic
- Uvicorn

### Database
- MySQL

### AI
- OpenAI API

## 📁 Project Structure

```text
MediAssist-AI/
│
├── backend/
│   ├── app/
│   │   ├── database/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   └── services/
│   │
│   ├── .env
│   ├── requirements.txt
│   └── venv/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── App.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md