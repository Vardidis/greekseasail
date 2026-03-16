import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Booking from '../../../models/Booking';

/**
 * GET /api/availability
 * Check availability for booking
 * Query params:
 * - service: 'daily' or 'weekly'
 * - startDate: ISO date string
 * - endDate: ISO date string (for weekly)
 * - timeSlot: 'morning' or 'evening' (for daily)
 */
export async function GET(request) {
  try {
    // Ensure Mongoose is connected
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 30000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 30000,
        authSource: 'admin',
        tls: true,
        tlsAllowInvalidCertificates: false,
      });
    }

    const { searchParams } = new URL(request.url);
    const service = searchParams.get('service');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const timeSlot = searchParams.get('timeSlot');

    // Validation
    if (!service || !startDate) {
      return NextResponse.json(
        { error: 'Service and startDate are required' },
        { status: 400 }
      );
    }

    if (!['daily', 'weekly'].includes(service)) {
      return NextResponse.json(
        { error: 'Service must be either "daily" or "weekly"' },
        { status: 400 }
      );
    }

    // For daily service, timeSlot is required
    if (service === 'daily' && !timeSlot) {
      return NextResponse.json(
        { error: 'Time slot is required for daily service' },
        { status: 400 }
      );
    }

    if (service === 'daily' && !['morning', 'evening'].includes(timeSlot)) {
      return NextResponse.json(
        { error: 'Time slot must be either "morning" or "evening"' },
        { status: 400 }
      );
    }

    // For weekly service, endDate is required
    if (service === 'weekly' && !endDate) {
      return NextResponse.json(
        { error: 'End date is required for weekly service' },
        { status: 400 }
      );
    }

    // Calculate endDate for daily service (same as startDate)
    const finalEndDate = service === 'daily' ? startDate : endDate;

    // Check availability using the Booking model method
    const availabilityResult = await Booking.checkAvailability(
      service,
      startDate,
      finalEndDate,
      timeSlot
    );

    return NextResponse.json({
      success: true,
      available: availabilityResult.available,
      service,
      startDate,
      endDate: finalEndDate,
      timeSlot: service === 'daily' ? timeSlot : null,
      conflicts: availabilityResult.conflicts.length,
      reason: availabilityResult.reason || null,
    });

  } catch (error) {
    console.error('Error checking availability:', error);
    return NextResponse.json(
      { 
        error: 'Failed to check availability',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/availability/time-slots
 * Get available time slots for a specific date
 * Body: { date: 'YYYY-MM-DD' }
 */
export async function POST(request) {
  try {
    // Ensure Mongoose is connected
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 30000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 30000,
        authSource: 'admin',
        tls: true,
        tlsAllowInvalidCertificates: false,
      });
    }

    const body = await request.json();
    const { date } = body;

    if (!date) {
      return NextResponse.json(
        { error: 'Date is required' },
        { status: 400 }
      );
    }

    // Get available time slots for the date
    const timeSlots = await Booking.getAvailableTimeSlots(date);

    return NextResponse.json({
      success: true,
      date,
      ...timeSlots,
    });

  } catch (error) {
    console.error('Error getting time slots:', error);
    return NextResponse.json(
      { 
        error: 'Failed to get time slots',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

