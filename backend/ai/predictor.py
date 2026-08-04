import joblib
import pandas as pd

from backend.ai.prescription import get_prescription

# Load trained model
model = joblib.load("backend/ml/model.pkl")
label_encoder = joblib.load("backend/ml/label_encoder.pkl")

# Features (must match the dataset)
FEATURES = [
    "fever",
    "cough",
    "headache",
    "fatigue",
    "sore_throat",
    "breathing_difficulty",
    "loss_of_smell",
    "chest_pain",
    "nausea",
    "vomiting",
    "light_sensitivity"
]


def predict_disease(symptoms: list):
    # Create empty feature vector
    data = {feature: 0 for feature in FEATURES}

    # Mark the symptoms provided by the user
    for symptom in symptoms:
        symptom = symptom.lower().replace(" ", "_")
        if symptom in data:
            data[symptom] = 1

    # Convert to DataFrame
    df = pd.DataFrame([data])

    # Predict disease
    prediction = model.predict(df)[0]
    disease = label_encoder.inverse_transform([prediction])[0]

    # Confidence score
    confidence = round(max(model.predict_proba(df)[0]) * 100, 2)

    # Get AI prescription
    result = get_prescription(disease, confidence)

    return result