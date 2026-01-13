@echo off
echo ========================================
echo   CardioVision AI - Backend Server
echo ========================================
echo.

REM Activate virtual environment
call .venv\Scripts\Activate.ps1

echo Starting Flask backend...
python backend\app.py

pause
