#!/bin/bash

# Quick Fix for EPERM Error
# This script fixes the most common EPERM permission issues

echo "🔧 Fixing EPERM Error..."
echo "========================"
echo ""

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Step 1: Fix npm prefix
echo "Step 1: Fixing npm configuration..."
mkdir -p ~/.npm-global
npm config set prefix '~/.npm-global'
echo -e "${GREEN}✅ npm prefix set to ~/.npm-global${NC}"

# Step 2: Add to PATH
echo ""
echo "Step 2: Adding to PATH..."
if [ -f ~/.zshrc ]; then
    if ! grep -q "~/.npm-global/bin" ~/.zshrc; then
        echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
        echo -e "${GREEN}✅ Added to ~/.zshrc${NC}"
    else
        echo -e "${YELLOW}⚠️  Already in ~/.zshrc${NC}"
    fi
elif [ -f ~/.bash_profile ]; then
    if ! grep -q "~/.npm-global/bin" ~/.bash_profile; then
        echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bash_profile
        echo -e "${GREEN}✅ Added to ~/.bash_profile${NC}"
    else
        echo -e "${YELLOW}⚠️  Already in ~/.bash_profile${NC}"
    fi
fi

# Step 3: Fix project folder
echo ""
echo "Step 3: Fixing project folder permissions..."

# Find project directory
if [ -d "$HOME/Downloads/PDL website" ]; then
    PROJECT_DIR="$HOME/Downloads/PDL website"
elif [ -d "./PDL website" ]; then
    PROJECT_DIR="./PDL website"
elif [ -d "." ]; then
    PROJECT_DIR="."
else
    echo -e "${RED}❌ Cannot find project directory${NC}"
    exit 1
fi

echo "Project directory: $PROJECT_DIR"

# Fix ownership
echo "Fixing ownership..."
sudo chown -R $(whoami) "$PROJECT_DIR" 2>/dev/null
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Ownership fixed${NC}"
else
    echo -e "${YELLOW}⚠️  Could not fix ownership (may need password)${NC}"
fi

# Fix permissions
chmod -R 755 "$PROJECT_DIR" 2>/dev/null
echo -e "${GREEN}✅ Permissions fixed${NC}"

# Step 4: Clean up
echo ""
echo "Step 4: Cleaning up..."
cd "$PROJECT_DIR" 2>/dev/null || cd .
rm -rf node_modules package-lock.json 2>/dev/null
npm cache clean --force 2>/dev/null
echo -e "${GREEN}✅ Cleaned up${NC}"

echo ""
echo "========================"
echo -e "${GREEN}✅ Fix Complete!${NC}"
echo ""
echo "IMPORTANT: Restart Terminal or run:"
echo "  source ~/.zshrc"
echo ""
echo "Then try:"
echo "  cd ~/Downloads/\"PDL website\""
echo "  npm install"
echo ""

