# Quick Setup Guide

## 🚀 Getting Started

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment
```bash
cp .env.example .env
```

Edit `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hotel-kai
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start MongoDB
Make sure MongoDB is running. If using local MongoDB:
```bash
# macOS (if installed via Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### Step 4: Run the Application

**Terminal 1 - Start Backend:**
```bash
npm run server
```

**Terminal 2 - Start Frontend:**
```bash
npm run dev
```

### Step 5: Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## 📝 First Steps

1. The database will be created automatically when you first run the server
2. You can add sample data through the API endpoints
3. Use the frontend interface to manage all hotel operations

## 🧪 Test API

Test if the backend is working:
```bash
curl http://localhost:5000/api/health
```

Should return: `{"status":"OK","message":"Hotel KAI API is running"}`

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend server starts without errors
- [ ] Frontend dev server starts without errors
- [ ] Can access http://localhost:3000
- [ ] API health check returns OK

## 🐛 Common Issues

**MongoDB Connection Error:**
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- Try: `mongosh` to test connection

**Port Already in Use:**
- Change PORT in .env
- Kill process using the port: `lsof -ti:5000 | xargs kill`

**Module Not Found:**
- Run `npm install` again
- Delete `node_modules` and reinstall

**CORS Errors:**
- Ensure backend is running before frontend
- Check VITE_API_URL matches backend URL


