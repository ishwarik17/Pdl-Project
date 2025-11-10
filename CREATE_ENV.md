# Create .env File - Quick Guide

## ✅ I've Created the Files For You!

I've automatically created both:
- `.env.example` (template file)
- `.env` (your actual configuration file)

**You're all set!** No need to copy anything.

---

## What's in the .env File?

The `.env` file contains:
- **PORT=5000** - Backend server port
- **MONGODB_URI** - Database connection (local MongoDB)
- **VITE_API_URL** - Frontend API endpoint
- **JWT_SECRET** - Secret key for authentication

---

## If You Need to Change Settings

Edit the `.env` file directly:

```bash
# Open in TextEdit (Mac)
open -a TextEdit .env

# Or use nano (Terminal)
nano .env
```

### Common Changes:

**If using MongoDB Atlas (cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hotel-kai
```

**If using different port:**
```
PORT=5001
VITE_API_URL=http://localhost:5001/api
```

---

## Verify .env File Exists

Check if the file is there:
```bash
ls -la .env
```

You should see:
```
-rw-r--r--  1 yourname  staff  234 Jan 15 10:30 .env
```

---

## Next Steps

Now that `.env` is created, you can:

1. **Start MongoDB:**
   ```bash
   brew services start mongodb-community
   ```

2. **Start the backend:**
   ```bash
   npm run server
   ```

3. **Start the frontend (in another terminal):**
   ```bash
   npm run dev
   ```

---

## Troubleshooting

**"Cannot find .env file"**
- Make sure you're in the project directory: `cd ~/Downloads/"PDL website"`
- Check if file exists: `ls -la .env`

**"Permission denied"**
- Fix permissions: `chmod 644 .env`

**"MongoDB connection error"**
- Check `MONGODB_URI` in `.env` matches your MongoDB setup
- Make sure MongoDB is running

---

**You're ready to go!** The `.env` file is created and configured. 🎉

