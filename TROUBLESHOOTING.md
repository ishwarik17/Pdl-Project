# Troubleshooting Guide

## Website Not Launching - Common Issues & Solutions

### 1. **Missing Dependencies**
If you see errors about missing modules:
```bash
npm install
```

### 2. **Port Already in Use**
If port 3000 is already in use:
- Kill the process: `lsof -ti:3000 | xargs kill` (macOS/Linux)
- Or change the port in `vite.config.js`

### 3. **MongoDB Not Running** (Backend)
If the backend server fails:
- Make sure MongoDB is running
- Check `MONGODB_URI` in `.env` file
- Start MongoDB: `brew services start mongodb-community` (macOS)

### 4. **Import Errors**
If you see "Cannot find module" errors:
- Check that all files exist in the correct locations
- Verify path aliases in `jsconfig.json` and `vite.config.js`
- Make sure file extensions are correct (.js, .jsx)

### 5. **React Context Errors**
If you see "useAuth must be used within AuthProvider":
- Make sure `App.jsx` wraps everything with `AuthProvider` and `SettingsProvider`
- Check that components using hooks are inside the provider tree

### 6. **Build Errors**
If Vite fails to start:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### 7. **Browser Console Errors**
Check browser console (F12) for specific error messages:
- Missing imports
- Syntax errors
- Undefined variables

### 8. **Quick Fix Checklist**
1. ✅ Run `npm install`
2. ✅ Check `.env` file exists and has correct values
3. ✅ Start MongoDB (if using backend)
4. ✅ Run `npm run dev` (not `npm start`)
5. ✅ Check browser console for errors
6. ✅ Verify all files are saved

### 9. **Common Error Messages**

**"Cannot find module '@/...'"**
- Fix: Check `jsconfig.json` and `vite.config.js` have correct path aliases

**"useNavigate() may be used only in the context of a Router component"**
- Fix: Make sure component is inside `<BrowserRouter>`

**"useAuth must be used within AuthProvider"**
- Fix: Wrap app with `<AuthProvider>` in `App.jsx`

**"Port 3000 is already in use"**
- Fix: Kill process or change port in `vite.config.js`

### 10. **Step-by-Step Launch**
```bash
# 1. Install dependencies
npm install

# 2. Create .env file (if not exists)
cp .env.example .env

# 3. Start MongoDB (in separate terminal)
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# 4. Start backend (in separate terminal)
npm run server

# 5. Start frontend
npm run dev

# 6. Open browser to http://localhost:3000
```

### 11. **Still Not Working?**
1. Check terminal for error messages
2. Check browser console (F12) for errors
3. Verify all files are in correct locations
4. Make sure Node.js version is 18+ (`node --version`)
5. Try clearing browser cache


