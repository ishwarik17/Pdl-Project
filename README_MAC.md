# 🍎 MacBook Quick Start Guide

## The Easiest Way (3 Steps)

### 1️⃣ Install Prerequisites (One-time)

**Install Node.js:**
- Go to [nodejs.org](https://nodejs.org)
- Download the **LTS version** (recommended)
- Double-click the `.pkg` file and follow the installer
- Restart Terminal after installation

**Install MongoDB:**
```bash
# Install Homebrew (if you don't have it)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community
```

### 2️⃣ First-Time Setup (5 minutes)

Open **Terminal** (Press `Cmd + Space`, type "Terminal"):

```bash
# Go to project folder
cd ~/Downloads/"PDL website"

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start MongoDB
brew services start mongodb-community

# Seed database (creates sample data)
npm run seed
```

### 3️⃣ Run the Website (Every Time)

**You need 2 Terminal windows:**

**Terminal Window 1 - Backend:**
```bash
cd ~/Downloads/"PDL website"
npm run server
```
✅ You should see: "Server running on http://localhost:5000"

**Terminal Window 2 - Frontend:**
```bash
cd ~/Downloads/"PDL website"
npm run dev
```
✅ You should see: "Local: http://localhost:3000/"

**Open Browser:**
- Go to: `http://localhost:3000`
- Login with: `admin@kaimaldives.com` / `admin123`

---

## 🚀 Even Easier: Use the Script!

I've created a helper script for you:

```bash
cd ~/Downloads/"PDL website"
./START.sh
```

This script will:
- ✅ Check if everything is installed
- ✅ Start MongoDB if needed
- ✅ Let you choose what to start
- ✅ Guide you through the process

---

## 📋 What Each Command Does

| Command | What It Does |
|---------|-------------|
| `npm install` | Downloads all required packages (one-time) |
| `npm run seed` | Creates sample data in database (one-time) |
| `npm run server` | Starts the backend API server |
| `npm run dev` | Starts the frontend website |

---

## 🎯 Quick Troubleshooting

**"command not found: npm"**
→ Install Node.js from nodejs.org

**"Port 3000 already in use"**
→ Another app is using port 3000. Close it or change port in `vite.config.js`

**"MongoDB connection error"**
→ Run: `brew services start mongodb-community`

**Website shows blank page**
→ Check both terminals for errors. Make sure both servers are running.

---

## 💡 Pro Tips

1. **Keep Terminal in Dock:** Right-click Terminal → Options → Keep in Dock
2. **Use iTerm2:** Better terminal app - download from [iterm2.com](https://iterm2.com)
3. **Split Panes:** In iTerm2, press `Cmd + D` to split panes and see both servers
4. **Bookmark:** Add `http://localhost:3000` to your browser bookmarks

---

## ✅ Success Checklist

When everything is working, you should see:
- ✅ Backend terminal: "Server running on http://localhost:5000"
- ✅ Frontend terminal: "Local: http://localhost:3000/"
- ✅ Browser: Beautiful Hotel KAI homepage
- ✅ Can login with admin credentials
- ✅ Can navigate to different pages

---

## 📞 Need More Help?

- See `MACBOOK_GUIDE.md` for detailed instructions
- See `TROUBLESHOOTING.md` for common issues
- Check terminal output for specific error messages

---

**That's it! You're ready to go! 🎉**


