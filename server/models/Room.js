import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['Available', 'Booked', 'Maintenance'],
    default: 'Available',
  },
  capacity: {
    type: Number,
    required: true,
  },
  amenities: [{
    type: String,
  }],
  description: {
    type: String,
  },
  image_url: {
    type: String,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Room', roomSchema);


