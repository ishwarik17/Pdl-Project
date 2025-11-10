import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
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
  nationality: {
    type: String,
    required: true,
  },
  membership: {
    type: String,
    enum: ['Regular', 'Silver', 'Gold', 'Platinum'],
    default: 'Regular',
  },
  total_stays: {
    type: Number,
    default: 0,
  },
  total_spent: {
    type: Number,
    default: 0,
  },
  currency: {
    type: String,
    default: 'USD',
  },
  preferences: {
    type: Map,
    of: String,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Customer', customerSchema);


