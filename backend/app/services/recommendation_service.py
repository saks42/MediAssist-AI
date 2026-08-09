def get_recommendation(symptoms):
    symptoms = [symptom.lower().strip() for symptom in symptoms]

    department = "General Medicine"
    doctor_type = "General Physician"
    suggested_tests = []
    priority = "Normal"

    # Respiratory symptoms
    if any(
        symptom in symptoms
        for symptom in ["cough", "shortness of breath", "breathing difficulty"]
    ):
        department = "Pulmonology"
        doctor_type = "Pulmonologist"
        suggested_tests = ["Chest X-Ray", "Pulmonary Function Test"]

    # Heart-related symptoms
    elif any(
        symptom in symptoms
        for symptom in ["chest pain", "palpitations", "heart pain"]
    ):
        department = "Cardiology"
        doctor_type = "Cardiologist"
        suggested_tests = ["ECG", "Blood Pressure Check"]
        priority = "High"

    # Stomach-related symptoms
    elif any(
        symptom in symptoms
        for symptom in ["stomach pain", "abdominal pain", "acidity", "vomiting"]
    ):
        department = "Gastroenterology"
        doctor_type = "Gastroenterologist"
        suggested_tests = ["CBC", "Liver Function Test"]

    # Skin-related symptoms
    elif any(
        symptom in symptoms
        for symptom in ["skin rash", "itching", "acne", "skin irritation"]
    ):
        department = "Dermatology"
        doctor_type = "Dermatologist"
        suggested_tests = ["Clinical Skin Examination"]

    # Fever / infection symptoms
    elif any(
        symptom in symptoms
        for symptom in ["fever", "chills", "body ache", "sore throat"]
    ):
        department = "General Medicine"
        doctor_type = "General Physician"
        suggested_tests = ["CBC", "Temperature Check"]

    return {
        "department": department,
        "doctor_type": doctor_type,
        "suggested_tests": suggested_tests,
        "priority": priority
    }