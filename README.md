# CardioVision AI

Next-Generation Cardiovascular Disease Risk Prediction Platform

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- pip and npm

### Backend Setup
```bash
# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\Activate.ps1
# Linux/Mac:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Train models (if not already trained)
python scripts/train_all_models.py

# Run backend (Option 1: Quick start script)
scripts\start_backend.bat

# Run backend (Option 2: Manual)
python backend/app.py
```

Backend will run at: `http://localhost:5000`

### Frontend Setup
```bash
# Quick start (Windows)
scripts\start_frontend.bat

# Or manual setup
cd frontend-react

# Install dependencies
npm install

# Run development server
npm start
```

Frontend will run at: `http://localhost:3000`

## 📁 Project Structure

```
ML PROJECT/
├── backend/                    # Flask API backend
│   ├── __init__.py
│   └── app.py                 # Main Flask application
├── frontend-react/             # React frontend
│   ├── public/
│   ├── src/
│   │   ├── pages/             # Page components
│   │   │   ├── Home.js
│   │   │   ├── RiskAssessment.js
│   │   │   ├── Analytics.js
│   │   │   └── About.js
│   │   ├── services/          # API service layer
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── data/                       # Dataset files
│   └── cardio_train.csv       # Training dataset (70K+ records)
├── models/                     # Trained ML models
│   └── logistic_regression_model.pkl
├── notebooks/                  # Jupyter notebooks for EDA
│   ├── EDA.ipynb
│   ├── Exploration.ipynb
│   └── Task-2-new.ipynb
├── utils/                      # Utility modules
│   ├── config.py              # Configuration settings
│   ├── model_trainer.py       # Model training utilities
│   └── preprocessing.py       # Data preprocessing
├── scripts/                    # Utility scripts
│   ├── train_all_models.py    # Train ML models
│   ├── verify_deployment.py   # Verify deployment
│   ├── start_backend.bat      # Quick start backend (Windows)
│   └── start_frontend.bat     # Quick start frontend (Windows)
├── requirements.txt            # Python dependencies
├── Procfile                    # Deployment configuration
└── README.md                   # This file
```

## 🔑 Key Features

- **Risk Assessment** - AI-powered cardiovascular disease prediction
- **Analytics Dashboard** - Interactive data visualizations
- **Real-time Predictions** - Instant risk assessment with probability scores
- **Dataset Statistics** - 70,000+ patient records

## 🛠️ Technology Stack

### Backend
- **Flask** - Web framework
- **Scikit-learn** - Machine learning
- **Pandas/NumPy** - Data processing
- **Flask-CORS** - Cross-origin support

### Frontend
- **React** - UI framework
- **Material-UI** - Component library
- **Plotly** - Data visualization
- **Axios** - HTTP client

## 🚢 Deployment

### Deploy Backend (Render/Railway/Heroku)
1. Push code to GitHub
2. Connect repository to deployment platform
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `gunicorn backend.app:app`
5. Add environment variables if needed

### Deploy Frontend (Vercel/Netlify)
```bash
cd frontend-react

# Build for production
npm run build

# Deploy to Vercel
vercel

# Or deploy to Netlify
netlify deploy --prod
```

## 📊 Model Information

- **Model Type**: Logistic Regression
- **Accuracy**: ~73%
- **Training Samples**: 62,776
- **Features**: Age, Gender, Height, Weight, Blood Pressure, Cholesterol, Glucose, Smoking, Alcohol, Physical Activity

## 🔒 Important Note

This platform is designed as an educational and research tool. It should not replace professional medical diagnosis. Always consult qualified healthcare professionals for medical advice.

## 📝 License

Educational Project - Semester 6 MLDL

## 👥 Authors

Machine Learning & Deep Learning Project
