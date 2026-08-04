from backend.ai.prescription_data import prescriptions


def get_prescription(disease: str, confidence: float = None):
    """
    Returns AI-generated prescription details
    based on the predicted disease.
    """

    data = prescriptions.get(disease)

    if not data:
        return {
            "predicted_disease": disease,
            "confidence": confidence,
            "recommended_specialist": "General Physician",
            "medicines": [],
            "lab_tests": [],
            "precautions": [
                "Consult a qualified doctor for further evaluation."
            ]
        }

    return {
        "predicted_disease": disease,
        "confidence": confidence,
        "recommended_specialist": data["specialist"],
        "medicines": data["medicines"],
        "lab_tests": data["lab_tests"],
        "precautions": data["precautions"]
    }