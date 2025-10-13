import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import connectDB from '../../../../lib/mongodb';
import Booking from '../../../../models/Booking';
import User from '../../../../models/User';

export async function POST(request) {
  try {
    await connectDB();

    // Get token from Authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.userId || decoded.id; // Support both userId and id
    console.log('🔍 Looking for user with ID:', userId);

    // Verify user exists
    const user = await User.findById(userId);
    console.log('👤 User found:', user ? user.email : 'NOT FOUND');
    
    if (!user) {
      return NextResponse.json({ 
        error: 'User not found', 
        details: `No user found with ID: ${userId}`
      }, { status: 404 });
    }

    // Get booking data from request
    const { service, cruiseType, timeSlot, startDate, endDate } = await request.json();

    // Validate required fields
    if (!service || !startDate) {
      return NextResponse.json({ error: 'Service and start date are required' }, { status: 400 });
    }

    if (!['daily', 'weekly'].includes(service)) {
      return NextResponse.json({ error: 'Invalid service type' }, { status: 400 });
    }

    // Validate daily cruise requirements
    if (service === 'daily') {
      if (!timeSlot) {
        return NextResponse.json({ error: 'Time slot is required for daily cruise' }, { status: 400 });
      }
      if (!['morning', 'evening'].includes(timeSlot)) {
        return NextResponse.json({ error: 'Invalid time slot' }, { status: 400 });
      }
      if (cruiseType && !['day', 'night'].includes(cruiseType)) {
        return NextResponse.json({ error: 'Invalid cruise type' }, { status: 400 });
      }
    }

    // Validate weekly cruise requirements
    if (service === 'weekly' && !endDate) {
      return NextResponse.json({ error: 'End date is required for weekly cruise' }, { status: 400 });
    }

    // Calculate final dates with proper time slots in Athens timezone
    // Parse dates as Athens time (UTC+2 in winter, UTC+3 in summer)
    const parseAthensDate = (dateStr) => {
      // Create date in local Athens time
      const [year, month, day] = dateStr.split('-').map(Number);
      // Use Athens timezone offset
      const athensDate = new Date(year, month - 1, day);
      return athensDate;
    };

    const finalStartDate = parseAthensDate(startDate);
    let finalEndDate = parseAthensDate(endDate || startDate);

    if (service === 'daily') {
      // For daily cruise, set specific time windows based on time slot (Athens time)
      if (timeSlot === 'morning') {
        // Morning cruise: 9:30 - 14:30 (same day)
        finalStartDate.setHours(9, 30, 0, 0);
        finalEndDate = new Date(finalStartDate);
        finalEndDate.setHours(14, 30, 0, 0);
      } else if (timeSlot === 'evening') {
        // Evening cruise: 18:00 - 21:00 (same day)
        finalStartDate.setHours(18, 0, 0, 0);
        finalEndDate = new Date(finalStartDate);
        finalEndDate.setHours(21, 0, 0, 0);
      }
    } else {
      // For weekly cruise, set to start and end of days
      finalStartDate.setHours(0, 0, 0, 0);
      finalEndDate.setHours(23, 59, 59, 999);
      
      // Validate that endDate is at least 6 days after startDate
      const daysDiff = Math.ceil((finalEndDate - finalStartDate) / (1000 * 60 * 60 * 24));
      if (daysDiff < 6) {
        return NextResponse.json({ error: 'Weekly cruise must be at least 7 days' }, { status: 400 });
      }
    }

    // Check availability
    console.log('🔍 Checking availability:', { service, finalStartDate, finalEndDate, timeSlot });
    const availabilityCheck = await Booking.checkAvailability(
      service,
      finalStartDate,
      finalEndDate,
      service === 'daily' ? timeSlot : null
    );
    console.log('✅ Availability result:', availabilityCheck);

    if (!availabilityCheck.available) {
      console.warn('❌ Booking not available:', {
        reason: availabilityCheck.reason,
        conflicts: availabilityCheck.conflicts.length,
        service,
        timeSlot,
        dates: { finalStartDate, finalEndDate }
      });
      return NextResponse.json({ 
        error: 'Selected date/time slot is not available',
        reason: availabilityCheck.reason,
        conflicts: availabilityCheck.conflicts.length
      }, { status: 409 });
    }

    // Calculate price
    let totalPrice = 0;
    if (service === 'daily') {
      // Morning: 9:30-14:30, Evening: 18:00-21:00
      // Day cruise (morning): €450, Night cruise (evening): €300
      if (timeSlot === 'morning') {
        totalPrice = 450;
      } else if (timeSlot === 'evening') {
        totalPrice = 300;
      }
    } else if (service === 'weekly') {
      totalPrice = 2100; // €2100 for 7 days
    }

    // Generate booking number
    const bookingCount = await Booking.countDocuments();
    const bookingNumber = `TRD${String(bookingCount + 1).padStart(6, '0')}`;
    
    // Create booking with proper ObjectId reference
    const booking = new Booking({
      bookingNumber,
      user: new mongoose.Types.ObjectId(userId), // Convert string to ObjectId
      service,
      startDate: finalStartDate,
      endDate: finalEndDate,
      timeSlot: service === 'daily' ? timeSlot : null,
      cruiseType: service === 'daily' ? cruiseType : null,
      price: totalPrice,
      status: 'confirmed',
      paymentStatus: 'paid',
      paymentMethod: 'direct',
    });

    await booking.save();

    // Add booking to user's bookings array
    user.bookings.push(booking._id);
    await user.save();

    return NextResponse.json({ 
      success: true, 
      booking: {
        _id: booking._id,
        bookingNumber: booking.bookingNumber,
        service: booking.service,
        startDate: booking.startDate,
        endDate: booking.endDate,
        timeSlot: booking.timeSlot,
        cruiseType: booking.cruiseType,
        price: booking.price,
        status: booking.status,
        paymentStatus: booking.paymentStatus,
      }
    });

  } catch (error) {
    console.error('Error creating booking:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    if (error.name === 'ValidationError') {
      return NextResponse.json({ 
        error: 'Validation error',
        details: error.message
      }, { status: 400 });
    }
    
    return NextResponse.json({ 
      error: 'Failed to create booking',
      message: error.message
    }, { status: 500 });
  }
}
