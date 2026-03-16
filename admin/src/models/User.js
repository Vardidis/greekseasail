import mongoose from 'mongoose';

// Reference to the User model from the main app
// This ensures both apps use the same collection

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    maxLength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
  },
  phone: {
    type: String,
    trim: true,
  },
  countryCode: {
    type: String,
    default: '+30'
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true,
  },
  googleProfile: {
    picture: String,
    verified_email: Boolean
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'captain'],
    default: 'user'
  },
  bookings: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking'
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better query performance
userSchema.index({ email: 1 });

export default mongoose.models.User || mongoose.model('User', userSchema);
