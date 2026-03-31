<div align="center">

# 🧬 CodeCure — AI Antibiotic Resistance Predictor

### *Smart Clinical Decision Support Tool Powered by Machine Learning*

[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![XGBoost](https://img.shields.io/badge/XGBoost-3.x-orange?style=for-the-badge&logo=python&logoColor=white)](https://xgboost.readthedocs.io/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

> **Academic & Hackathon Project** — An end-to-end AI-powered system that assists doctors in predicting antibiotic resistance profiles for bacterial infections using patient clinical data.

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack & Tools](#-tech-stack--tools)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [API Reference](#-api-reference)
- [Technical Workflow](#-technical-workflow)
- [Antibiotics Covered](#-antibiotics-covered)
- [Screenshots](#-screenshots)
- [Disclaimer](#-disclaimer)

---

## 🔍 Overview

**CodeCure** is a full-stack web application that leverages a trained **XGBoost machine learning model** to predict antibiotic resistance patterns for bacterial infections. Designed for healthcare professionals and academic demonstration, it provides:

- ⚡ **Real-time predictions** across 15 antibiotic classes
- 🎯 **Per-antibiotic resistance classification**: `Susceptible` / `Intermediate` / `Resistant`
- 💊 **Recommended antibiotic list** based on susceptibility predictions
- 📊 **Interactive visualizations** with bar and pie charts
- 🏥 **Professional medical UI** built for clinical usability

The system accepts patient data (age, gender, bacterial strain, comorbidities, hospitalization history) and returns a complete resistance profile in under one second.

---

## ✨ Features

### 🖥️ Frontend
- **Animated Landing Page** — 3D orbital hero section with Framer Motion
- **Glassmorphism UI** — Premium dark-theme medical dashboard design
- **Patient Input Form** — Dropdowns, number inputs, and Yes/No toggle switches
- **Color-Coded Result Cards** — Green (Susceptible), Yellow (Intermediate), Red (Resistant)
- **Interactive Charts** — Bar chart (overview) + Pie chart (distribution) via Recharts
- **Recommended Antibiotics** — Curated list of susceptible antibiotics for treatment guidance
- **Loading Animation** — Tri-ring spinner overlay during API calls
- **Toast Notifications** — Success/error feedback on prediction completion
- **Responsive Design** — Works across desktop and tablet

### ⚙️ Backend
- **FastAPI REST API** — High-performance async Python backend
- **Multi-Model Prediction** — Separate XGBoost classifier per antibiotic
- **Robust Preprocessing** — Automatic fallback encoding when pkl encoder is version-incompatible
- **Health Check Endpoint** — `/health` returns model load status
- **CORS Enabled** — Ready for cross-origin frontend integration
- **Swagger UI** — Auto-generated interactive API docs at `/docs`

---

## 🛠️ Tech Stack & Tools

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Python** | 3.10+ | Core backend language |
| **FastAPI** | 0.110+ | REST API framework |
| **Uvicorn** | 0.29+ | ASGI web server |
| **XGBoost** | 3.x | Machine learning classifiers |
| **scikit-learn** | 1.8+ | Preprocessing utilities |
| **joblib** | 1.3+ | .pkl model loading |
| **pandas** | 2.x | Data manipulation |
| **numpy** | 1.26+ | Numerical operations |
| **Pydantic** | 2.x | Request/response validation |

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 18+ | UI framework |
| **Vite** | 5+ | Build tool & dev server |
| **TailwindCSS** | v4 | Utility-first styling |
| **Framer Motion** | Latest | Animations & 3D effects |
| **Recharts** | Latest | Bar & pie chart visualizations |
| **Axios** | Latest | HTTP client for API calls |
| **React Router DOM** | v6+ | Client-side routing |
| **Lucide React** | Latest | Icon library |
| **React Hot Toast** | Latest | Toast notifications |

### ML Pipeline
| Component | Detail |
|----------|--------|
| **Algorithm** | XGBoost (Gradient Boosted Trees) |
| **Model Type** | Multi-label classification (one model per antibiotic) |
| **Feature Count** | 28 engineered features |
| **Output Classes** | 0 = Susceptible · 1 = Intermediate · 2 = Resistant |
| **Antibiotics** | 15 separate classifiers |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    DOCTOR / USER                        │
│              (Browser: localhost:5173)                  │
└───────────────────────┬─────────────────────────────────┘
                        │  HTTP Request
                        ▼
┌─────────────────────────────────────────────────────────┐
│              REACT FRONTEND (Vite)                      │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │ LandingPage │  │PredictionPage│  │   Components  │  │
│  │  (Hero, How │  │ (Form+Results│  │ Cards, Charts │  │
│  │   It Works) │  │  +Charts)    │  │  Navbar etc.  │  │
│  └─────────────┘  └──────┬───────┘  └───────────────┘  │
│                          │ axios POST /predict           │
└──────────────────────────┼──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│              FASTAPI BACKEND (:8000)                    │
│                                                         │
│   POST /predict ──► preprocess_input()                  │
│                          │                              │
│              ┌───────────▼──────────────┐               │
│              │   Manual 28-Feature OHE  │               │
│              │  (Souches + Gender +     │               │
│              │   Comorbidities +        │               │
│              │   Numeric passthrough)   │               │
│              └───────────┬──────────────┘               │
│                          │                              │
│              ┌───────────▼──────────────┐               │
│              │   model.pkl (dict)       │               │
│              │ ┌────────┐ ┌──────────┐  │               │
│              │ │AMX/AMP │ │   CIP    │  │  ×15 models   │
│              │ │XGBoost │ │ XGBoost  │  │               │
│              │ └────────┘ └──────────┘  │               │
│              └───────────┬──────────────┘               │
│                          │                              │
│   Response ◄─────────────┘                              │
│   {predictions, recommended, summary}                   │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
CODECURE/
│
├── 📄 README.md                    ← This file
├── 📄 requirements.txt             ← Python dependencies
├── 🤖 model.pkl                   ← Trained XGBoost model dict (15 antibiotics)
├── 🔧 encoders (1).pkl            ← Original encoder (version-note below)
│
├── backend/
│   ├── 🐍 main.py                 ← FastAPI app entry point
│   ├── 🐍 model_loader.py         ← Loads model.pkl at startup
│   └── 🐍 utils.py                ← 28-feature OHE encoder + predictor
│
└── frontend/
    ├── 📄 index.html               ← HTML entry (SEO meta, Google Fonts)
    ├── ⚙️  vite.config.js          ← Vite + Tailwind plugin + API proxy
    ├── 📦 package.json
    └── src/
        ├── 🧩 App.jsx              ← Router (2 routes)
        ├── 🧩 main.jsx             ← ReactDOM + Toaster
        ├── 🎨 index.css            ← Global styles, glassmorphism, animations
        │
        ├── components/
        │   ├── Navbar.jsx          ← Sticky glassmorphism navigation
        │   ├── AntibioticCard.jsx  ← 3D hover card per antibiotic
        │   ├── ResistanceBadge.jsx ← Color-coded S/I/R badge
        │   ├── ResultCharts.jsx    ← Recharts bar + pie visualizations
        │   └── LoadingOverlay.jsx  ← Animated loading overlay
        │
        ├── pages/
        │   ├── LandingPage.jsx     ← Hero, About, How It Works, CTA
        │   └── PredictionPage.jsx  ← Patient form + results + recommendations
        │
        └── services/
            └── api.js              ← Axios API service layer
```

---

## 🚀 Installation & Setup

### Prerequisites

| Requirement | Version |
|------------|---------|
| Python | 3.10 or higher |
| Node.js | 18 or higher |
| npm | 8 or higher |

---

### Step 1 — Clone / Open the Project

```bash
# If cloning from GitHub
git clone https://github.com/your-username/codecure.git
cd codecure

# Or navigate to the existing folder
cd C:\Users\dell\Desktop\CODECURE
```

---

### Step 2 — Backend Setup

```bash
# Install Python dependencies
pip install -r requirements.txt

# Start the FastAPI server
cd backend
python -m uvicorn main:app --reload --port 8000
```

✅ Backend running at: **http://localhost:8000**  
📄 API docs at: **http://localhost:8000/docs**

---

### Step 3 — Frontend Setup

```bash
# Open a new terminal
cd frontend

# Install Node dependencies (first time only)
npm install

# Start the Vite dev server
npm run dev
```

✅ Frontend running at: **http://localhost:5173**

---

### Step 4 — Open the App

Navigate to **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 🔌 API Reference

### `GET /health`
Returns the server status and whether ML models are loaded.

**Response:**
```json
{
  "status": "ok",
  "models_loaded": true,
  "antibiotics": ["AMX/AMP", "AMC", "CZ", "FOX", "CTX/CRO", "..."]
}
```

---

### `GET /antibiotics`
Returns the full list of antibiotics the model can predict.

---

### `POST /predict`
Predicts antibiotic resistance for a given patient profile.

**Request Body:**
```json
{
  "age": 45,
  "gender": "M",
  "Souches": "E. coli",
  "Diabetes": "Yes",
  "Hypertension": "No",
  "Hospital_before": "Yes",
  "Infection_Freq": 3
}
```

**Response:**
```json
{
  "predictions": {
    "AMX/AMP": "Resistant",
    "AMC": "Intermediate",
    "CZ": "Resistant",
    "IPM": "Susceptible",
    "GEN": "Susceptible",
    "CIP": "Resistant"
  },
  "recommended_antibiotics": ["IPM", "GEN"],
  "summary": {
    "total": 15,
    "susceptible": 3,
    "intermediate": 2,
    "resistant": 10
  }
}
```

**Input Fields:**

| Field | Type | Values |
|-------|------|--------|
| `age` | integer | 0 – 120 |
| `gender` | string | `"M"` \| `"F"` |
| `Souches` | string | Bacterial strain name |
| `Diabetes` | string | `"Yes"` \| `"No"` |
| `Hypertension` | string | `"Yes"` \| `"No"` |
| `Hospital_before` | string | `"Yes"` \| `"No"` |
| `Infection_Freq` | integer | 0 – 50 |

**Resistance Classes:**

| Code | Label | Meaning |
|------|-------|---------|
| `0` | ✅ Susceptible | Antibiotic is effective |
| `1` | ⚠️ Intermediate | Borderline — use with caution |
| `2` | 🚫 Resistant | Antibiotic is ineffective |

---

## ⚙️ Technical Workflow

```
1. PATIENT DATA INPUT
   └─ Doctor fills form: age, gender, bacterial strain,
      comorbidities (Diabetes, Hypertension),
      hospitalization history, infection frequency

2. FEATURE ENGINEERING (28 features)
   ├─ [0–17]  Souches → One-Hot Encoded (18 bacterial strain categories)
   ├─ [18–19] Gender  → One-Hot Encoded [F, M]
   ├─ [20–21] Diabetes → One-Hot Encoded [No, Yes]
   ├─ [22–23] Hypertension → One-Hot Encoded [No, Yes]
   ├─ [24–25] Hospital_before → One-Hot Encoded [No, Yes]
   ├─ [26]    Age → Numeric passthrough
   └─ [27]    Infection_Freq → Numeric passthrough

3. MODEL INFERENCE
   └─ 15 XGBoost classifiers run in parallel
      Each outputs: 0 (Susceptible) / 1 (Intermediate) / 2 (Resistant)

4. RESULT AGGREGATION
   ├─ Map numeric classes → label strings
   ├─ Filter susceptible antibiotics → recommended list
   └─ Compute summary counts

5. RESPONSE DELIVERY
   └─ JSON response → React frontend
      Renders: cards, charts, recommendations
```

---

## 💊 Antibiotics Covered

| # | Antibiotic | Class |
|---|-----------|-------|
| 1 | AMX/AMP | Aminopenicillin |
| 2 | AMC | Beta-lactam + inhibitor |
| 3 | CZ | First-gen Cephalosporin |
| 4 | FOX | Second-gen Cephalosporin |
| 5 | CTX/CRO | Third-gen Cephalosporin |
| 6 | IPM | Carbapenem |
| 7 | GEN | Aminoglycoside |
| 8 | AN | Aminoglycoside |
| 9 | Acide nalidixique | Quinolone |
| 10 | ofx | Fluoroquinolone |
| 11 | CIP | Fluoroquinolone |
| 12 | Furanes | Nitrofuran |
| 13 | Co-trimoxazole | Sulfonamide |
| 14 | colistine | Polymyxin |
| 15 | *(additional)* | — |

---

## 📸 Screenshots

| Landing Page | Prediction Form |
|:-----------:|:---------------:|
| Animated hero with 3D orbital, About section, model accuracy bars | Patient input form with toggles for comorbidities |

| Resistance Results | Charts |
|:-----------------:|:------:|
| Color-coded cards per antibiotic (green/yellow/red) | Bar chart + Pie chart distribution |

---

## ⚠️ Disclaimer

> This application is designed for **academic demonstration and hackathon presentation purposes only**.
>
> - AI predictions should **never replace** laboratory culture and sensitivity (C&S) testing
> - All antibiotic prescribing decisions must be reviewed by a **qualified physician or clinical pharmacist**
> - The model was trained on a specific clinical dataset and may not generalize to all patient populations
> - This tool is **not FDA/CE approved** for clinical use

---

## 👨‍💻 Author

Built for academic and hackathon demonstration of AI-assisted clinical decision making.

---

<div align="center">

**CodeCure** — Bridging AI and Healthcare 🏥

*"Smarter prescriptions. Fewer resistant bugs."*

</div>
