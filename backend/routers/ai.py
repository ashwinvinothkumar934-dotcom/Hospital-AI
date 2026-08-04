from fastapi import APIRouter
from pydantic import BaseModel

from backend.ai.predictor import predict_disease
from backend.ai.prescription import get_prescription

router = APIRouter(
    prefix="/ai",
    tags=["AI Disease Prediction"]
)


class SymptomRequest(BaseModel):
    symptoms: list[str]


# ==========================
# Disease Prediction
# ==========================
@router.post("/predict")
def predict(request: SymptomRequest):
    result = predict_disease(request.symptoms)
    return result


# ==========================
# Prescription Recommendation
# ==========================
@router.get("/prescription/{disease}")
def prescription(disease: str):
    return get_prescription(disease)