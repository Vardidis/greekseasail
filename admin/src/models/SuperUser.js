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

const superUserSchema = new mongoose.Schema({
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
    required: true,
    minLength: 6
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  role: {
    type: String,
    enum: ['superadmin', 'admin'],
    default: 'admin'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: Date,
}, {
  timestamps: true
});

// Index for better query performance
superUserSchema.index({ email: 1 });

// Hash password before saving
superUserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
superUserSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
superUserSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  return user;
};

export default mongoose.models.SuperUser || mongoose.model('SuperUser', superUserSchema);
