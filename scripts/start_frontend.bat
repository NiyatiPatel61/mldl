@echo off
echo ========================================
echo   CardioVision AI - Frontend (React)
echo ========================================
echo.

cd frontend-react

echo Installing dependencies...
call npm install

echo.
echo Starting React development server...
call npm start

pause
