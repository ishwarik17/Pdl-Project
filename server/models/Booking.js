import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  guest_name: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  room_name: {
    type: String,
    required: true,
  },
  check_in: {
    type: Date,
    required: true,
  },
  check_out: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Checked-In', 'Checked-Out', 'Cancelled'],
    default: 'Pending',
  },
  total_amount: {
    type: Number,
    default: 0,
  },
  currency: {
    type: String,
    default: 'USD',
  },
  special_requests: {
    type: String,
  },
  created_date: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Booking', bookingSchema);


