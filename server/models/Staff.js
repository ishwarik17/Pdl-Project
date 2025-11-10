import mongoose from 'mongoose';

const staffSchema = new mongoose.Schema({
  full_name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
  },
  role: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
  },
  nationality: {
    type: String,
    required: true,
  },
  location: {
    type: String,
  },
  hire_date: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['Active', 'On Leave', 'Terminated'],
    default: 'Active',
  },
}, {
  timestamps: true,
});

export default mongoose.model('Staff', staffSchema);


