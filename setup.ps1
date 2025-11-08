# SponsorMatch Quick Setup Script for Windows

Write-Host "🚀 Setting up SponsorMatch..." -ForegroundColor Cyan

# Check if Node.js is installed
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

# Check if Python is installed
if (-not (Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Python is not installed. Please install Python 3.9+ first." -ForegroundColor Red
    exit 1
}

Write-Host "`nInstalling Backend Dependencies..." -ForegroundColor Blue
Set-Location backend
npm install
Set-Location ..

Write-Host "`nInstalling Frontend Dependencies..." -ForegroundColor Blue
Set-Location frontend
npm install
Set-Location ..

Write-Host "`nInstalling Scoring Service Dependencies..." -ForegroundColor Blue
Set-Location scoring-service
pip install -r requirements.txt
Set-Location ..

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "`nNext steps:"
Write-Host "1. Setup your Supabase project and run database/schema.sql"
Write-Host "2. Copy .env.example files and fill in your credentials"
Write-Host "3. Run the services:"
Write-Host "   - Backend: cd backend; npm run dev"
Write-Host "   - Frontend: cd frontend; npm run dev"
Write-Host "   - Scoring: cd scoring-service; python main.py"
Write-Host "`nHappy hacking! 🎯" -ForegroundColor Cyan
