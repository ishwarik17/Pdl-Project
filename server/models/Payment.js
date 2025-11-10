import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  transaction_id: {
    type: String,
    unique: true,
    required: true,
  },
  guest_name: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'USD',
  },
  payment_method: {
    type: String,
    enum: ['Credit Card', 'Debit Card', 'Cash', 'Bank Transfer', 'PayPal'],
    required: true,
  },
  card_provider: {
    type: String,
  },
  status: {
    type: String,
    enum: ['Paid', 'Pending', 'Failed', 'Refunded'],
    default: 'Pending',
  },
  booking_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
  },
  payment_date: {
    type: Date,
    default: Date.now,
  },
  created_date: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Payment', paymentSchema);


