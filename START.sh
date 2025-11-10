#!/bin/bash

# Hotel KAI Maldives - Quick Start Script for MacBook
# This script helps you start the website easily

echo "🏨 Hotel KAI Maldives - Quick Start"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo "Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js from https://nodejs.org"
    exit 1
else
    echo -e "${GREEN}✅ Node.js found: $(node --version)${NC}"
fi

# Check if npm is installed
echo "Checking npm..."
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed!${NC}"
    exit 1
else
    echo -e "${GREEN}✅ npm found: $(npm --version)${NC}"
fi

# Check if MongoDB is running
echo "Checking MongoDB..."
if pgrep -x "mongod" > /dev/null || brew services list | grep -q "mongodb-community.*started"; then
    echo -e "${GREEN}✅ MongoDB is running${NC}"
else
    echo -e "${YELLOW}⚠️  MongoDB is not running${NC}"
    echo "Starting MongoDB..."
    brew services start mongodb-community 2>/dev/null || echo -e "${RED}Failed to start MongoDB. Please start it manually.${NC}"
fi

# Check if .env exists
if [ ! -f .env ]; then
    echo -e "${YELLOW}⚠️  .env file not found. Creating from .env.example...${NC}"
    cp .env.example .env 2>/dev/null || echo -e "${RED}Failed to create .env file${NC}"
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  Dependencies not installed. Installing...${NC}"
    npm install
fi

echo ""
echo "=================================="
echo "Choose an option:"
echo "1) Start Backend Server (Terminal 1)"
echo "2) Start Frontend Server (Terminal 2)"
echo "3) Seed Database (one-time setup)"
echo "4) Start Both (requires iTerm2 or multiple terminals)"
echo ""
read -p "Enter choice [1-4]: " choice

case $choice in
    1)
        echo -e "${GREEN}Starting Backend Server...${NC}"
        echo "Keep this terminal open!"
        npm run server
        ;;
    2)
        echo -e "${GREEN}Starting Frontend Server...${NC}"
        echo "Keep this terminal open!"
        npm run dev
        ;;
    3)
        echo -e "${GREEN}Seeding Database...${NC}"
        npm run seed
        ;;
    4)
        echo -e "${YELLOW}Starting both servers...${NC}"
        echo "This will open two terminal windows"
        echo ""
        # Start backend in new terminal
        osascript -e 'tell app "Terminal" to do script "cd \"'"$(pwd)"'\" && npm run server"'
        sleep 2
        # Start frontend in new terminal
        osascript -e 'tell app "Terminal" to do script "cd \"'"$(pwd)"'\" && npm run dev"'
        echo -e "${GREEN}✅ Both servers starting in separate windows${NC}"
        echo "Open http://localhost:3000 in your browser"
        ;;
    *)
        echo -e "${RED}Invalid choice${NC}"
        exit 1
        ;;
esac

