import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  guest_name: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['Service', 'Food', 'Room', 'Amenities', 'Overall'],
    default: 'Overall',
  },
  response: {
    type: String,
  },
  booking_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
  },
  created_date: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Feedback', feedbackSchema);


