#!/bin/bash

# Quick Fix Script for npm Permission Errors on MacBook
# Run this script to automatically fix common permission issues

echo "🔧 Fixing npm Permission Issues..."
echo "=================================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Check if running as root
if [ "$EUID" -eq 0 ]; then 
   echo -e "${RED}❌ Don't run this script as root/sudo${NC}"
   exit 1
fi

echo "Step 1: Checking npm configuration..."
npm_prefix=$(npm config get prefix)
echo "Current npm prefix: $npm_prefix"

if [[ "$npm_prefix" == *"/usr/local"* ]] || [[ "$npm_prefix" == *"/opt"* ]]; then
    echo -e "${YELLOW}⚠️  npm is using system directory (can cause permission issues)${NC}"
    echo "Fixing npm prefix..."
    
    # Create npm global directory
    mkdir -p ~/.npm-global
    
    # Set npm prefix
    npm config set prefix '~/.npm-global'
    
    # Add to PATH
    if [ -f ~/.zshrc ]; then
        if ! grep -q "~/.npm-global/bin" ~/.zshrc; then
            echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
            echo -e "${GREEN}✅ Added to ~/.zshrc${NC}"
        fi
    elif [ -f ~/.bash_profile ]; then
        if ! grep -q "~/.npm-global/bin" ~/.bash_profile; then
            echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bash_profile
            echo -e "${GREEN}✅ Added to ~/.bash_profile${NC}"
        fi
    fi
    
    echo -e "${GREEN}✅ npm prefix fixed!${NC}"
    echo -e "${YELLOW}⚠️  Please restart Terminal or run: source ~/.zshrc${NC}"
else
    echo -e "${GREEN}✅ npm prefix looks good${NC}"
fi

echo ""
echo "Step 2: Checking project folder permissions..."

# Get current directory
if [ -d "~/Downloads/PDL website" ]; then
    PROJECT_DIR="$HOME/Downloads/PDL website"
elif [ -d "./PDL website" ]; then
    PROJECT_DIR="./PDL website"
else
    PROJECT_DIR="."
fi

echo "Project directory: $PROJECT_DIR"

# Check if we can write to the directory
if [ ! -w "$PROJECT_DIR" ]; then
    echo -e "${YELLOW}⚠️  Permission issue detected${NC}"
    echo "Fixing folder permissions..."
    
    # Fix ownership
    sudo chown -R $(whoami) "$PROJECT_DIR" 2>/dev/null
    
    # Fix permissions
    chmod -R 755 "$PROJECT_DIR" 2>/dev/null
    
    echo -e "${GREEN}✅ Folder permissions fixed!${NC}"
else
    echo -e "${GREEN}✅ Folder permissions look good${NC}"
fi

echo ""
echo "Step 3: Clearing npm cache..."
npm cache clean --force
echo -e "${GREEN}✅ Cache cleared${NC}"

echo ""
echo "Step 4: Checking for package-lock.json issues..."
if [ -f "package-lock.json" ] && [ ! -w "package-lock.json" ]; then
    echo -e "${YELLOW}⚠️  package-lock.json has permission issues${NC}"
    sudo chown $(whoami) package-lock.json 2>/dev/null
    chmod 644 package-lock.json 2>/dev/null
    echo -e "${GREEN}✅ package-lock.json permissions fixed${NC}"
fi

echo ""
echo "=================================="
echo -e "${GREEN}✅ Permission fixes complete!${NC}"
echo ""
echo "Next steps:"
echo "1. If npm prefix was changed, restart Terminal or run:"
echo "   source ~/.zshrc"
echo ""
echo "2. Try npm install again:"
echo "   npm install"
echo ""
echo "3. If still having issues, see FIX_NPM_PERMISSIONS.md"

