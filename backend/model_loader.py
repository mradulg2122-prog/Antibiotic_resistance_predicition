"""
model_loader.py
---------------
Loads the trained ML model dictionary and encoders from .pkl files
at application startup. Models and encoders are loaded independently
so a broken encoder file does NOT block predictions.
"""

import os
import joblib
import logging

logger = logging.getLogger(__name__)

# ── Resolve paths relative to this file ──────────────────────────────────────
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH   = os.path.join(BASE_DIR, "model.pkl")
ENCODER_PATH = os.path.join(BASE_DIR, "encoders (1).pkl")

# Module-level singletons
models   = None   # dict: { antibiotic_name -> XGBClassifier }
encoders = None   # fitted ColumnTransformer or dict, may be None on failure


def load_artifacts():
    """
    Load model and encoders from disk independently.
    If encoders cannot be loaded (e.g. sklearn version mismatch),
    `encoders` is set to None and fallback encoding is used.
    Returns (models, encoders).
    """
    global models, encoders

    # ── Load model (required) ─────────────────────────────────────────────
    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(f"model.pkl not found at {MODEL_PATH}")

    logger.info("Loading model from %s", MODEL_PATH)
    models = joblib.load(MODEL_PATH)   # dict of XGBClassifiers
    logger.info("✅ Loaded %d antibiotic models: %s", len(models), list(models.keys()))

    # ── Load encoders (optional) ──────────────────────────────────────────
    if not os.path.exists(ENCODER_PATH):
        logger.warning("encoders.pkl not found — using fallback encoding.")
        encoders = None
    else:
        try:
            logger.info("Loading encoders from %s", ENCODER_PATH)
            encoders = joblib.load(ENCODER_PATH)
            logger.info("✅ Encoders loaded: %s", type(encoders).__name__)
        except Exception as e:
            logger.warning(
                "⚠️  Could not load encoders.pkl (%s). "
                "Falling back to built-in feature encoding.", e
            )
            encoders = None

    return models, encoders


def get_antibiotic_list():
    """Return the list of antibiotics the model can predict."""
    if models is None:
        raise RuntimeError("Models not loaded. Call load_artifacts() first.")
    return list(models.keys())
