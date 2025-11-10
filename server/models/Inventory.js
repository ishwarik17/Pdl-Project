import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  item_name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 0,
  },
  unit: {
    type: String,
    default: 'pieces',
  },
  status: {
    type: String,
    enum: ['Sufficient', 'Stable', 'Low', 'Critical'],
    default: 'Stable',
  },
  min_threshold: {
    type: Number,
    default: 10,
  },
  supplier: {
    type: String,
  },
  last_restocked: {
    type: Date,
  },
  cost_per_unit: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

export default mongoose.model('Inventory', inventorySchema);


