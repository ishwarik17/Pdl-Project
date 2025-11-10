# Easy Guide to Run Website on MacBook 🍎

## Prerequisites Check

First, make sure you have these installed:

### 1. Check Node.js
Open **Terminal** (Press `Cmd + Space`, type "Terminal", press Enter) and run:
```bash
node --version
```

**If you see a version number (like v18.x.x or v20.x.x):** ✅ You're good!
**If you see "command not found":** Install Node.js from [nodejs.org](https://nodejs.org) (download the LTS version)

### 2. Check npm
```bash
npm --version
```

**If you see a version number:** ✅ You're good!
**If not:** Node.js installation includes npm, so install Node.js first.

### 3. Check MongoDB
```bash
mongod --version
```

**If you see a version:** ✅ MongoDB is installed!
**If not:** Install MongoDB:
```bash
# Using Homebrew (recommended)
brew tap mongodb/brew
brew install mongodb-community
```

**Don't have Homebrew?** Install it first:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

---

## Step-by-Step Setup (5 Minutes)

### Step 1: Open Terminal
Press `Cmd + Space`, type "Terminal", press Enter.

### Step 2: Navigate to Project Folder
```bash
cd ~/Downloads/"PDL website"
```

### Step 3: Install Dependencies
```bash
npm install
```

⏳ This takes 1-2 minutes. Wait for it to finish.

### Step 4: Create Environment File
```bash
cp .env.example .env
```

### Step 5: Start MongoDB
```bash
brew services start mongodb-community
```

**First time?** You might need to allow MongoDB in System Settings > Privacy & Security.

### Step 6: Seed Database (Optional but Recommended)
```bash
npm run seed
```

This creates sample data. You'll see:
```
✅ Created 6 rooms
✅ Created 8 customers
...
✅ Created default admin (admin@kaimaldives.com / admin123)
```

---

## Running the Website (Every Time)

You need **TWO terminal windows** open:

### Terminal 1: Backend Server

1. Open Terminal (or use the same one)
2. Navigate to project:
   ```bash
   cd ~/Downloads/"PDL website"
   ```
3. Start backend:
   ```bash
   npm run server
   ```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

**Keep this terminal open!** Don't close it.

### Terminal 2: Frontend

1. Open a **NEW Terminal window** (Press `Cmd + T` in Terminal, or open Terminal again)
2. Navigate to project:
   ```bash
   cd ~/Downloads/"PDL website"
   ```
3. Start frontend:
   ```bash
   npm run dev
   ```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

### Step 7: Open in Browser

1. Open **Safari** or **Chrome**
2. Go to: `http://localhost:3000`
3. You should see the Hotel KAI Maldives homepage! 🎉

---

## Quick Commands Reference

### Start Everything (in order):
```bash
# Terminal 1
cd ~/Downloads/"PDL website"
npm run server

# Terminal 2 (new window)
cd ~/Downloads/"PDL website"
npm run dev
```

### Stop Everything:
- Press `Ctrl + C` in each terminal window
- To stop MongoDB: `brew services stop mongodb-community`

### Restart Everything:
1. Stop both terminals (`Ctrl + C`)
2. Start again using the commands above

---

## Login Credentials

After seeding the database, use:
- **Email:** `admin@kaimaldives.com`
- **Password:** `admin123`

---

## Troubleshooting

### "Port 3000 already in use"
Someone else is using port 3000. Change it:
1. Open `vite.config.js`
2. Change `port: 3000` to `port: 3001`
3. Restart frontend
4. Go to `http://localhost:3001`

### "MongoDB connection error"
1. Check if MongoDB is running:
   ```bash
   brew services list
   ```
2. If not running, start it:
   ```bash
   brew services start mongodb-community
   ```

### "Cannot find module"
Run:
```bash
npm install
```

### "npm: command not found"
Install Node.js from [nodejs.org](https://nodejs.org)

### Website shows blank page
1. Check browser console (Press `Cmd + Option + I` in Chrome/Safari)
2. Look for red error messages
3. Check both terminals for error messages

### Backend won't start
1. Make sure MongoDB is running
2. Check `.env` file exists
3. Try:
   ```bash
   brew services restart mongodb-community
   ```

---

## Tips for MacBook

### Create Desktop Shortcuts

**Option 1: Create Aliases**
1. Open Terminal
2. Add to `~/.zshrc` (or `~/.bash_profile`):
   ```bash
   alias hotel-backend='cd ~/Downloads/"PDL website" && npm run server'
   alias hotel-frontend='cd ~/Downloads/"PDL website" && npm run dev'
   ```
3. Reload: `source ~/.zshrc`
4. Now just type `hotel-backend` or `hotel-frontend`

**Option 2: Use iTerm2**
- Download [iTerm2](https://iterm2.com) for better terminal experience
- Split panes to see both servers at once

### Keep Servers Running
- Don't close the terminal windows while using the website
- To run in background, use `screen` or `tmux` (advanced)

---

## What You Should See

✅ **Homepage:** Beautiful landing page with queen scallop shell logo
✅ **Navigation:** Sidebar on the left with menu items
✅ **Login:** Click any protected page to see login screen
✅ **Dashboard:** After login, see analytics and stats
✅ **Sample Data:** Rooms, customers, staff, etc. (if you seeded)

---

## Need Help?

1. Check `TROUBLESHOOTING.md` for detailed solutions
2. Check browser console (F12 or Cmd+Option+I) for errors
3. Check terminal output for error messages
4. Make sure both servers are running (two terminals)

---

## Summary Checklist

- [ ] Node.js installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MongoDB installed and running
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created
- [ ] Database seeded (`npm run seed`)
- [ ] Backend running (Terminal 1: `npm run server`)
- [ ] Frontend running (Terminal 2: `npm run dev`)
- [ ] Browser open to `http://localhost:3000`

**All checked?** Your website should be running! 🎉


