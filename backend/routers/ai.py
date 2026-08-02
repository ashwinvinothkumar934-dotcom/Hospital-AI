from fastapi import APIRouter
from pydantic import BaseModel

from backend.ai.predictor import predict_disease

router = APIRouter(
    prefix="/ai",
    tags=["AI Disease Prediction"]
)


class SymptomRequest(BaseModel):
    symptoms: list[str]


@router.post("/predict")
def predict(request: SymptomRequest):
    result = predict_disease(request.symptoms)
    return result