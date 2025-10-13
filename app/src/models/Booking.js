import mongoose from 'mongoose';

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
  // For daily cruises: the date of the cruise
  // For weekly cruises: the start date of the week
  startDate: {
    type: Date,
    required: true,
  },
  // For daily cruises: same as startDate
  // For weekly cruises: the end date (startDate + 6 days)
  endDate: {
    type: Date,
    required: true,
  },
  // Time slot for daily cruises: 'morning' (9:30-14:30) or 'evening' (18:00-21:00)
  // Null for weekly cruises
  timeSlot: {
    type: String,
    enum: ['morning', 'evening', null],
    default: null,
  },
  // Cruise type selection
  cruiseType: {
    type: String,
    enum: ['day', 'night'],
    default: null, // Only for daily cruises
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'confirmed', // Since we're not using Stripe anymore
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'paid', // Since we're bypassing payment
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
// Note: bookingNumber already has unique index from schema definition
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

// Virtual for duration (in days)
bookingSchema.virtual('duration').get(function() {
  if (!this.startDate || !this.endDate) return 0;
  const diff = this.endDate - this.startDate;
  return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
});

// Method to check if booking is active (not cancelled)
bookingSchema.methods.isActive = function() {
  return this.status !== 'cancelled';
};

// Static method to check availability for a date range
bookingSchema.statics.checkAvailability = async function(service, startDate, endDate, timeSlot = null) {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  
  const end = new Date(endDate);
  end.setHours(23, 59, 59, 999);

  // Find all active bookings that overlap with the requested date range
  const overlappingBookings = await this.find({
    status: { $ne: 'cancelled' },
    $or: [
      // Booking starts within the requested range
      { startDate: { $gte: start, $lte: end } },
      // Booking ends within the requested range
      { endDate: { $gte: start, $lte: end } },
      // Booking encompasses the entire requested range
      { startDate: { $lte: start }, endDate: { $gte: end } }
    ]
  });

  // If checking for weekly cruise
  if (service === 'weekly') {
    // Any overlapping booking (weekly or daily) makes it unavailable
    return {
      available: overlappingBookings.length === 0,
      conflicts: overlappingBookings,
    };
  }

  // If checking for daily cruise
  if (service === 'daily' && timeSlot) {
    // Check if there's a weekly booking overlapping
    const weeklyConflicts = overlappingBookings.filter(b => b.service === 'weekly');
    if (weeklyConflicts.length > 0) {
      return {
        available: false,
        conflicts: weeklyConflicts,
        reason: 'Ship is booked for weekly cruise',
      };
    }

    // Check if the same day and time slot is already booked
    const dailyConflicts = overlappingBookings.filter(b => 
      b.service === 'daily' && 
      b.timeSlot === timeSlot &&
      b.startDate.toDateString() === start.toDateString()
    );

    return {
      available: dailyConflicts.length === 0,
      conflicts: dailyConflicts,
      reason: dailyConflicts.length > 0 ? 'Time slot already booked' : null,
    };
  }

  return {
    available: false,
    conflicts: [],
    reason: 'Invalid service or time slot',
  };
};

// Static method to get available time slots for a specific date
bookingSchema.statics.getAvailableTimeSlots = async function(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  // Check if there's a weekly booking on this date
  const weeklyBooking = await this.findOne({
    service: 'weekly',
    status: { $ne: 'cancelled' },
    startDate: { $lte: end },
    endDate: { $gte: start }
  });

  if (weeklyBooking) {
    return {
      available: false,
      morning: false,
      evening: false,
      reason: 'Ship is booked for weekly cruise',
    };
  }

  // Check daily bookings for this date
  const dailyBookings = await this.find({
    service: 'daily',
    status: { $ne: 'cancelled' },
    startDate: { $gte: start, $lte: end }
  });

  const morningBooked = dailyBookings.some(b => b.timeSlot === 'morning');
  const eveningBooked = dailyBookings.some(b => b.timeSlot === 'evening');

  return {
    available: !morningBooked || !eveningBooked,
    morning: !morningBooked,
    evening: !eveningBooked,
    reason: null,
  };
};

// Static method to get unavailable dates for a date range
bookingSchema.statics.getUnavailableDates = async function(startDate, endDate) {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  
  const end = new Date(endDate);
  end.setHours(23, 59, 59, 999);

  // Get all active bookings in the range
  const bookings = await this.find({
    status: { $ne: 'cancelled' },
    $or: [
      { startDate: { $gte: start, $lte: end } },
      { endDate: { $gte: start, $lte: end } },
      { startDate: { $lte: start }, endDate: { $gte: end } }
    ]
  }).sort({ startDate: 1 });

  const unavailableDates = [];
  const partiallyAvailableDates = [];

  // Process each booking
  for (const booking of bookings) {
    if (booking.service === 'weekly') {
      // Add all dates in the weekly booking range
      const current = new Date(booking.startDate);
      while (current <= booking.endDate) {
        const dateStr = current.toISOString().split('T')[0];
        if (!unavailableDates.includes(dateStr)) {
          unavailableDates.push(dateStr);
        }
        current.setDate(current.getDate() + 1);
      }
    } else if (booking.service === 'daily') {
      const dateStr = booking.startDate.toISOString().split('T')[0];
      
      // Check if both time slots are booked for this date
      const sameDate = bookings.filter(b => 
        b.service === 'daily' && 
        b.startDate.toISOString().split('T')[0] === dateStr &&
        b.status !== 'cancelled'
      );
      
      const morningBooked = sameDate.some(b => b.timeSlot === 'morning');
      const eveningBooked = sameDate.some(b => b.timeSlot === 'evening');
      
      if (morningBooked && eveningBooked) {
        if (!unavailableDates.includes(dateStr)) {
          unavailableDates.push(dateStr);
        }
      } else if (!partiallyAvailableDates.includes(dateStr) && !unavailableDates.includes(dateStr)) {
        partiallyAvailableDates.push(dateStr);
      }
    }
  }

  return {
    unavailableDates: unavailableDates.sort(),
    partiallyAvailableDates: partiallyAvailableDates.sort(),
  };
};

export default mongoose.models.Booking || mongoose.model('Booking', bookingSchema);

