@echo off
echo ========================================
echo AI Learning Path ML Service Setup
echo ========================================
echo.

echo Step 1: Installing Python dependencies...
pip install -r requirements.txt
echo.

echo Step 2: Training ML model...
python train_model.py
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the ML service, run:
echo   python app.py
echo.
pause
