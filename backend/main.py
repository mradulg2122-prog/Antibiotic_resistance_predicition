"""
main.py
-------
FastAPI application entry point for the AI Antibiotic Resistance Prediction System.

Run with:
    uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import logging
import traceback

from model_loader import load_artifacts, get_antibiotic_list
from utils import preprocess_input, predict_all_antibiotics

# ── Logging ──────────────────────────────────────────────────────────────────
logging.basicConfig(level=logging.INFO, format="%(levelname)s | %(name)s | %(message)s")
logger = logging.getLogger(__name__)

# ── App init ─────────────────────────────────────────────────────────────────
app = FastAPI(
    title="AI Antibiotic Resistance Predictor",
    description="Clinical Decision Support System powered by XGBoost",
    version="1.0.0",
)

# ── CORS ──────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],        # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Load ML artifacts once at startup ─────────────────────────────────────────
models = None
encoders = None

@app.on_event("startup")
async def startup_event():
    global models, encoders
    try:
        models, encoders = load_artifacts()
        logger.info("✅ ML artifacts loaded successfully.")
    except Exception as e:
        logger.error("❌ Failed to load ML artifacts: %s", e)


# ── Pydantic request / response schemas ──────────────────────────────────────
class PredictionRequest(BaseModel):
    age: int = Field(..., ge=0, le=120, example=45)
    gender: str = Field(..., example="M")
    Souches: str = Field(..., example="E. coli")
    Diabetes: str = Field(..., example="No")
    Hypertension: str = Field(..., example="Yes")
    Hospital_before: str = Field(..., example="No")
    Infection_Freq: int = Field(..., ge=0, le=50, example=2)


class PredictionResponse(BaseModel):
    predictions: dict
    recommended_antibiotics: list
    summary: dict


# ── Routes ────────────────────────────────────────────────────────────────────

@app.get("/health", tags=["Health"])
async def health_check():
    """Liveness probe – returns status of the ML models."""
    return {
        "status": "ok",
        "models_loaded": models is not None,
        "antibiotics": get_antibiotic_list() if models else [],
    }


@app.get("/antibiotics", tags=["Info"])
async def list_antibiotics():
    """Return the full list of antibiotics the system can predict."""
    if models is None:
        raise HTTPException(status_code=503, detail="Models not loaded")
    return {"antibiotics": get_antibiotic_list()}


@app.post("/predict", response_model=PredictionResponse, tags=["Prediction"])
async def predict(request: PredictionRequest):
    """
    Predict antibiotic resistance for a given patient profile.

    Returns resistance label for every antibiotic:
      - Susceptible  (class 0)
      - Intermediate (class 1)
      - Resistant    (class 2)
    """
    if models is None:
        raise HTTPException(status_code=503, detail="ML models are not loaded yet. Please try again.")

    try:
        # 1. Preprocess
        X = preprocess_input(request.dict(), encoders)
        logger.info("Processed input shape: %s", X.shape)

        # 2. Predict for all antibiotics
        predictions = predict_all_antibiotics(models, X)

        # 3. Build helper summaries
        recommended = [ab for ab, label in predictions.items() if label == "Susceptible"]
        summary = {
            "total":        len(predictions),
            "susceptible":  sum(1 for v in predictions.values() if v == "Susceptible"),
            "intermediate": sum(1 for v in predictions.values() if v == "Intermediate"),
            "resistant":    sum(1 for v in predictions.values() if v == "Resistant"),
        }

        return PredictionResponse(
            predictions=predictions,
            recommended_antibiotics=recommended,
            summary=summary,
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error("Prediction error: %s\n%s", e, traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")
