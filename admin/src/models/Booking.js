import mongoose from 'mongoose';

// Reference to the existing Booking schema from the main app
// This ensures both apps use the same collection

const bookingSchema = new mongoose.Schema({
  bookingNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  service: {
    type: String,
    enum: ['daily', 'weekly'],
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  timeSlot: {
    type: String,
    enum: ['morning', 'evening', null],
    default: null,
  },
  cruiseType: {
    type: String,
    enum: ['day', 'night'],
    default: null,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'confirmed',
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'paid',
  },
  paymentMethod: {
    type: String,
    enum: ['card', 'cash', 'bank_transfer', 'direct'],
    default: 'direct',
  },
  notes: {
    type: String,
    maxLength: 500,
  },
  cancellationReason: {
    type: String,
    maxLength: 500,
  },
  cancelledAt: {
    type: Date,
  },
}, {
  timestamps: true,
});

// Indexes for better query performance
bookingSchema.index({ user: 1 });
bookingSchema.index({ startDate: 1, endDate: 1 });
bookingSchema.index({ service: 1, startDate: 1 });
bookingSchema.index({ status: 1 });

// Compound index for availability checks
bookingSchema.index({ 
  startDate: 1, 
  endDate: 1, 
  status: 1,
  service: 1,
  timeSlot: 1
});

export default mongoose.models.Booking || mongoose.model('Booking', bookingSchema);
