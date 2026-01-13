@echo off
echo ============================================================
echo   CardioVision AI - Production Server Startup
echo ============================================================
echo.

REM Activate virtual environment
call .venv\Scripts\activate.bat

echo Checking models...
if not exist "models\logistic_regression_model.pkl" (
    echo WARNING: Model not found. Training Logistic Regression model first...
    python train_all_models.py
)

echo.
echo Starting Flask Backend Server...
echo Server will be available at: http://localhost:5000
echo API Documentation: http://localhost:5000/api/health
echo.

REM Start the backend server (not in debug mode for production)
python backend\app.py

pause
