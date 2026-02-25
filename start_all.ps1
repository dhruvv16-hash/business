# PanelMind AI - Unified Startup Script
# Simplified version for reliability

Write-Host "Starting PanelMind AI Ecosystem..."

# 1. API Backend (Django)
Write-Host "Preparing Django API..."
cd e:\BUSINESS\api
if (!(Test-Path "venv")) {
    python -m venv venv
}
.\venv\Scripts\activate
python -m pip install -r requirements.txt
python manage.py migrate
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd e:\BUSINESS\api; .\venv\Scripts\activate; python manage.py runserver 8000"

# 2. AI Service (FastAPI)
Write-Host "Preparing AI Service..."
cd e:\BUSINESS\ai_service
if (!(Test-Path "venv")) {
    python -m venv venv
}
.\venv\Scripts\activate
python -m pip install -r requirements.txt
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd e:\BUSINESS\ai_service; .\venv\Scripts\activate; python app/main.py"

# 3. Dashboard Frontend (Next.js)
Write-Host "Preparing Dashboard Frontend..."
cd e:\BUSINESS\dashboard
npm install
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd e:\BUSINESS\dashboard; npm run dev"

Write-Host "All systems are being initialized in separate windows!"
Write-Host "   - API: http://localhost:8000"
Write-Host "   - AI Service: http://localhost:8001"
Write-Host "   - Dashboard: http://localhost:3000"
