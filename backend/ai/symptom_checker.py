from backend.ai.disease_data import DISEASE_DATABASE


def predict_disease(symptoms: list[str]):
    # Convert all symptoms to lowercase
    symptoms = [symptom.lower().strip() for symptom in symptoms]

    best_match = None
    highest_score = 0

    for disease, details in DISEASE_DATABASE.items():
        disease_symptoms = [
            symptom.lower()
            for symptom in details["symptoms"]
        ]

        score = len(
            set(symptoms).intersection(disease_symptoms)
        )

        if score > highest_score:
            highest_score = score
            best_match = disease

    if best_match:
        details = DISEASE_DATABASE[best_match]

        return {
            "predicted_disease": best_match,
            "matched_symptoms": highest_score,
            "risk_level": details["risk"],
            "recommendation": details["recommendation"]
        }

    return {
        "predicted_disease": "Unknown",
        "matched_symptoms": 0,
        "risk_level": "Unknown",
        "recommendation": "Please consult a doctor."
    }