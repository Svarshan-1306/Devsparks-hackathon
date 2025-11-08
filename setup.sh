#!/bin/bash

# SponsorMatch Quick Setup Script

echo "🚀 Setting up SponsorMatch..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python is not installed. Please install Python 3.9+ first."
    exit 1
fi

echo -e "${BLUE}Installing Backend Dependencies...${NC}"
cd backend
npm install
cd ..

echo -e "${BLUE}Installing Frontend Dependencies...${NC}"
cd frontend
npm install
cd ..

echo -e "${BLUE}Installing Scoring Service Dependencies...${NC}"
cd scoring-service
pip3 install -r requirements.txt
cd ..

echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Setup your Supabase project and run database/schema.sql"
echo "2. Copy .env.example files and fill in your credentials"
echo "3. Run the services:"
echo "   - Backend: cd backend && npm run dev"
echo "   - Frontend: cd frontend && npm run dev"
echo "   - Scoring: cd scoring-service && python main.py"
echo ""
echo "Happy hacking! 🎯"
