# Hotel KAI Maldives - Management System

A comprehensive hotel management system built with React and Node.js/Express, featuring a beautiful UI and complete backend API.

## 🚀 Features

- **Dashboard**: Real-time analytics and statistics
- **Room Management**: View and manage hotel rooms
- **Booking System**: Complete booking lifecycle management
- **Customer Management**: Guest profiles and loyalty tracking
- **Staff Management**: Employee information and department organization
- **Inventory Control**: Track supplies and stock levels
- **Payment Processing**: Transaction management and tracking
- **Feedback System**: Guest reviews and ratings
- **Reports & Analytics**: Comprehensive data visualization

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd "PDL website"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and configure:
   - `MONGODB_URI`: Your MongoDB connection string
   - `PORT`: Backend server port (default: 5000)
   - `VITE_API_URL`: Frontend API URL (default: http://localhost:5000/api)

4. **Start MongoDB**
   - Local: Make sure MongoDB is running on `mongodb://localhost:27017`
   - Cloud: Update `MONGODB_URI` in `.env` with your connection string

## 🎯 Running the Application

### Development Mode

**Terminal 1 - Backend Server:**
```bash
npm run server
```
Server will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
Frontend will run on `http://localhost:3000`

### Production Build

```bash
# Build frontend
npm run build

# Start server (production)
npm run server
```

## 📁 Project Structure

```
PDL website/
├── components/          # React components
│   ├── ui/             # UI component library
│   ├── branding/       # Logo components
│   └── dashboard/     # Dashboard components
├── pages/              # Page components
├── server/             # Backend server
│   ├── models/         # MongoDB models
│   ├── routes/         # API routes
│   └── index.js        # Server entry point
├── api/                # API client
├── utils/              # Utility functions
├── App.jsx             # Main app component
├── main.jsx            # Frontend entry point
├── index.html          # HTML template
└── package.json        # Dependencies
```

## 🔌 API Endpoints

All endpoints are prefixed with `/api`

### Bookings
- `GET /api/booking` - Get all bookings
- `GET /api/booking/:id` - Get single booking
- `POST /api/booking` - Create booking
- `PUT /api/booking/:id` - Update booking
- `DELETE /api/booking/:id` - Delete booking

### Rooms
- `GET /api/room` - Get all rooms
- `GET /api/room/:id` - Get single room
- `POST /api/room` - Create room
- `PUT /api/room/:id` - Update room
- `DELETE /api/room/:id` - Delete room

### Customers
- `GET /api/customer` - Get all customers
- `GET /api/customer/:id` - Get single customer
- `POST /api/customer` - Create customer
- `PUT /api/customer/:id` - Update customer
- `DELETE /api/customer/:id` - Delete customer

### Staff
- `GET /api/staff` - Get all staff
- `GET /api/staff/:id` - Get single staff member
- `POST /api/staff` - Create staff member
- `PUT /api/staff/:id` - Update staff member
- `DELETE /api/staff/:id` - Delete staff member

### Inventory
- `GET /api/inventory` - Get all inventory items
- `GET /api/inventory/:id` - Get single item
- `POST /api/inventory` - Create item
- `PUT /api/inventory/:id` - Update item
- `DELETE /api/inventory/:id` - Delete item

### Payments
- `GET /api/payment` - Get all payments
- `GET /api/payment/:id` - Get single payment
- `POST /api/payment` - Create payment
- `PUT /api/payment/:id` - Update payment
- `DELETE /api/payment/:id` - Delete payment

### Feedback
- `GET /api/feedback` - Get all feedback
- `GET /api/feedback/:id` - Get single feedback
- `POST /api/feedback` - Create feedback
- `PUT /api/feedback/:id` - Update feedback
- `DELETE /api/feedback/:id` - Delete feedback

## 🎨 Tech Stack

### Frontend
- **React 18** - UI library
- **React Router** - Routing
- **TanStack Query** - Data fetching
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **CORS** - Cross-origin requests

## 📝 Environment Variables

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/hotel-kai
VITE_API_URL=http://localhost:5000/api
JWT_SECRET=your-secret-key-here
```

## 🧪 Testing the API

You can test the API using tools like Postman or curl:

```bash
# Get all bookings
curl http://localhost:5000/api/booking

# Create a booking
curl -X POST http://localhost:5000/api/booking \
  -H "Content-Type: application/json" \
  -d '{
    "guest_name": "John Doe",
    "country": "USA",
    "room_name": "Ocean Villa 101",
    "check_in": "2025-01-15",
    "check_out": "2025-01-20",
    "status": "Confirmed"
  }'
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify network connectivity for cloud instances

### Port Already in Use
- Change `PORT` in `.env` for backend
- Update `VITE_API_URL` accordingly

### CORS Errors
- Ensure backend is running before frontend
- Check `VITE_API_URL` matches backend URL

## 📄 License

This project is private and proprietary.

## 👥 Support

For issues or questions, please contact the development team.

---

**Hotel KAI Maldives** - Where Luxury Meets Its Home. 🏝️


