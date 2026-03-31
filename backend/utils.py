"""
utils.py
--------
Preprocessing and prediction helpers.

Feature encoding for this North African clinical dataset:
  The ColumnTransformer used during training likely applied OneHotEncoding
  to categorical features producing 28 total features:

  [0-17]  Souches (bacterial strain) OHE — 18 categories
  [18-19] gender OHE  — [F, M]
  [20-21] Diabetes OHE — [No, Yes]
  [22-23] Hypertension OHE — [No, Yes]
  [24-25] Hospital_before OHE — [No, Yes]
  [26]    age (passthrough)
  [27]    Infection_Freq (passthrough)
"""

import numpy as np
import pandas as pd
import logging

logger = logging.getLogger(__name__)

# ── Class label mapping: model outputs 0 / 1 / 2 ────────────────────────────
CLASS_LABELS = {0: "Susceptible", 1: "Intermediate", 2: "Resistant"}

# ── Bacterial strain categories (order must match training OHE) ───────────────
SOUCHES_CATEGORIES = [
    "Escherichia coli",
    "Klebsiella pneumoniae",
    "Pseudomonas aeruginosa",
    "Staphylococcus aureus",
    "Proteus mirabilis",
    "Enterococcus faecalis",
    "Acinetobacter baumannii",
    "Streptococcus agalactiae",
    "Enterobacter cloacae",
    "Salmonella spp.",
    "Streptococcus pneumoniae",
    "Morganella morganii",
    "Proteus vulgaris",
    "Providencia stuartii",
    "Haemophilus influenzae",
    "Citrobacter freundii",
    "Klebsiella oxytoca",
    "Serratia marcescens",
    # Frontend aliases (mapped to nearest)
    "E. coli",
    "Klebsiella pneumoniae",
    "Pseudomonas aeruginosa",
    "Staphylococcus aureus",
    "Proteus mirabilis",
    "Enterococcus faecalis",
    "Acinetobacter baumannii",
    "Streptococcus pneumoniae",
    "Enterobacter cloacae",
    "Salmonella typhi",
]

# Alias map: frontend display name → canonical training category index (0-17)
SOUCHE_ALIAS = {
    "E. coli":                   0,  # → Escherichia coli
    "Escherichia coli":          0,
    "Klebsiella pneumoniae":     1,
    "Pseudomonas aeruginosa":    2,
    "Staphylococcus aureus":     3,
    "Proteus mirabilis":         4,
    "Enterococcus faecalis":     5,
    "Acinetobacter baumannii":   6,
    "Streptococcus agalactiae":  7,
    "Streptococcus pneumoniae":  10,
    "Enterobacter cloacae":      8,
    "Salmonella typhi":          9,
    "Salmonella spp.":           9,
    "Morganella morganii":       11,
    "Proteus vulgaris":          12,
    "Providencia stuartii":      13,
    "Haemophilus influenzae":    14,
    "Citrobacter freundii":      15,
    "Klebsiella oxytoca":        16,
    "Serratia marcescens":       17,
}

# ── Total feature count expected by the model ────────────────────────────────
N_FEATURES = 28
N_SOUCHES  = 18   # OHE columns for Souches


def preprocess_input(raw: dict, encoders) -> np.ndarray:
    """
    Transform raw JSON input into 28-element feature array.

    Tries the fitted ColumnTransformer first; falls back to
    manual OHE if the transformer is unavailable (version mismatch).
    """
    row = {
        "age":             int(raw["age"]),
        "gender":          str(raw["gender"]),
        "Souches":         str(raw["Souches"]),
        "Diabetes":        str(raw["Diabetes"]),
        "Hypertension":    str(raw["Hypertension"]),
        "Hospital_before": str(raw["Hospital_before"]),
        "Infection_Freq":  int(raw["Infection_Freq"]),
    }
    df = pd.DataFrame([row])

    # ── Try fitted encoder first ─────────────────────────────────────────
    if encoders is not None:
        try:
            if hasattr(encoders, "transform"):
                X = encoders.transform(df)
                return np.array(X)
            if isinstance(encoders, dict):
                return _dict_encode(df, encoders)
        except Exception as e:
            logger.warning("Encoder transform failed (%s). Using manual OHE.", e)

    # ── Manual OHE fallback ──────────────────────────────────────────────
    return _manual_ohe(row)


def _manual_ohe(row: dict) -> np.ndarray:
    """
    Manually construct the 28-feature array that the ColumnTransformer
    would have produced, using our best-guess of the training encoding.

    Layout (28 features):
        [0-17]  Souches OHE (18 categories)
        [18-19] gender  OHE  [F=idx0, M=idx1]
        [20-21] Diabetes OHE [No=idx0, Yes=idx1]
        [22-23] Hypertension OHE [No=idx0, Yes=idx1]
        [24-25] Hospital_before OHE [No=idx0, Yes=idx1]
        [26]    age (numeric)
        [27]    Infection_Freq (numeric)
    """
    feat = np.zeros(N_FEATURES, dtype=float)

    # ── Souches (0-17) ───────────────────────────────────────────────────
    souche_idx = SOUCHE_ALIAS.get(row["Souches"], 0)
    feat[souche_idx] = 1.0

    # ── gender (18-19): [F, M] ───────────────────────────────────────────
    gender = str(row["gender"]).upper().strip()
    if gender in ("M", "MALE"):
        feat[19] = 1.0
    else:
        feat[18] = 1.0

    # ── Diabetes (20-21): [No, Yes] ──────────────────────────────────────
    if _is_yes(row["Diabetes"]):
        feat[21] = 1.0
    else:
        feat[20] = 1.0

    # ── Hypertension (22-23): [No, Yes] ─────────────────────────────────
    if _is_yes(row["Hypertension"]):
        feat[23] = 1.0
    else:
        feat[22] = 1.0

    # ── Hospital_before (24-25): [No, Yes] ───────────────────────────────
    if _is_yes(row["Hospital_before"]):
        feat[25] = 1.0
    else:
        feat[24] = 1.0

    # ── Numeric passthrough ───────────────────────────────────────────────
    feat[26] = float(row["age"])
    feat[27] = float(row["Infection_Freq"])

    logger.debug("Manual OHE features: %s", feat)
    return feat.reshape(1, -1)


def _is_yes(val: str) -> bool:
    return str(val).strip().lower() in ("yes", "oui", "1", "true")


def _dict_encode(df: pd.DataFrame, encoders: dict) -> np.ndarray:
    """Encode using a dict of column-level encoders."""
    parts = []
    for col, enc in encoders.items():
        if col in df.columns:
            parts.append(enc.transform(df[[col]]))
    return np.hstack(parts) if parts else _manual_ohe(df.iloc[0].to_dict())


def label_prediction(numeric: int) -> str:
    """Convert numeric class (0/1/2) to label string."""
    return CLASS_LABELS.get(int(numeric), "Unknown")


def predict_all_antibiotics(models: dict, X: np.ndarray) -> dict:
    """
    Run prediction for every antibiotic model.
    Returns dict mapping antibiotic name → label string.
    """
    results = {}
    for antibiotic, clf in models.items():
        try:
            pred = clf.predict(X)[0]
            results[antibiotic] = label_prediction(pred)
        except Exception as e:
            logger.error("Prediction failed for %s: %s", antibiotic, e)
            results[antibiotic] = "Error"
    return results
