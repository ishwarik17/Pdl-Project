# Quick Start Guide - Launch the Website

## Step 1: Install Dependencies
```bash
cd "PDL website"
npm install
```

## Step 2: Create Environment File
```bash
cp .env.example .env
```

Edit `.env` and set:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hotel-kai
VITE_API_URL=http://localhost:5000/api
JWT_SECRET=your-secret-key-here
```

## Step 3: Start MongoDB (if using local MongoDB)
**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Windows:**
```bash
net start MongoDB
```

Or use MongoDB Atlas (cloud) and update `MONGODB_URI` in `.env`

## Step 4: Seed the Database (Optional but Recommended)
```bash
npm run seed
```

This creates sample data and default admin:
- Email: `admin@kaimaldives.com`
- Password: `admin123`

## Step 5: Start the Backend Server
Open a **new terminal** and run:
```bash
cd "PDL website"
npm run server
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

## Step 6: Start the Frontend
Open **another new terminal** and run:
```bash
cd "PDL website"
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

## Step 7: Open in Browser
Open your browser and go to:
```
http://localhost:3000
```

## Common Issues

### "Cannot find module" errors
```bash
npm install
```

### Port 3000 already in use
Change port in `vite.config.js`:
```js
server: {
  port: 3001, // Change this
}
```

### MongoDB connection error
- Make sure MongoDB is running
- Check `MONGODB_URI` in `.env`
- For cloud MongoDB, use the connection string from MongoDB Atlas

### "useAuth must be used within AuthProvider"
This should be fixed now. If you still see it, make sure `App.jsx` wraps everything with `AuthProvider`.

### Backend not starting
- Check if MongoDB is running
- Verify `.env` file exists
- Check if port 5000 is available

## What You Should See

1. **Homepage** - Beautiful landing page with queen scallop shell logo
2. **Login Page** - If you try to access protected pages
3. **Navigation** - Sidebar with all menu items
4. **Sample Data** - If you ran the seed script

## Next Steps

1. Login with: `admin@kaimaldives.com` / `admin123`
2. Explore the dashboard
3. Click on rooms, customers, staff, or inventory cards to see details
4. Try editing items (admin only)
5. Respond to feedback (admin only)

## Need Help?

Check `TROUBLESHOOTING.md` for more detailed solutions.


