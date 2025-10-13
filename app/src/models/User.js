import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Connect to MongoDB if not already connected
if (mongoose.connection.readyState === 0) {
  console.log('🔗 Connecting Mongoose to MongoDB...');
  mongoose.connect(process.env.MONGODB_URI, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 45000,
    connectTimeoutMS: 30000,
    authSource: 'admin',
    tls: true,
    tlsAllowInvalidCertificates: false,
  }).then(() => {
    console.log('✅ Mongoose connected to MongoDB');
  }).catch((error) => {
    console.error('❌ Mongoose connection failed:', error);
  });
}

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: function() {
      return !this.googleId; // Required only if not Google user
    },
    trim: true,
    maxLength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: function() {
      return !this.googleId; // Required only if not Google user
    },
    minLength: 6
  },
  phone: {
    type: String,
    trim: true,
    match: [/^\+?[\d\s-()]+$/, 'Please enter a valid phone number']
  },
  countryCode: {
    type: String,
    default: '+30'
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true // Allows multiple null values
  },
  googleProfile: {
    picture: String,
    verified_email: Boolean
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  isPhoneVerified: {
    type: Boolean,
    default: false
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'captain'],
    default: 'user'
  },
  preferences: {
    language: {
      type: String,
      enum: ['en', 'el'],
      default: 'el'
    },
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: true }
    }
  },
  profile: {
    avatar: String,
    bio: String,
    dateOfBirth: Date,
    nationality: String,
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    }
  },
  bookings: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking'
  }],
  favorites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip'
  }],
  lastLogin: Date,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better query performance
// Note: email and googleId already have unique indexes from schema definition
userSchema.index({ phone: 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  if (!this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

// Static method to find by email or googleId
userSchema.statics.findByEmailOrGoogleId = function(email, googleId) {
  const query = { email };
  if (googleId) {
    query.$or = [{ email }, { googleId }];
  }
  return this.findOne(query);
};

export default mongoose.models.User || mongoose.model('User', userSchema);
