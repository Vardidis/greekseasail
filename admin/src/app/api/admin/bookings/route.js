import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '../../../../lib/mongodb';
import Booking from '../../../../models/Booking';
import User from '../../../../models/User'; // Import User model so Mongoose can populate

/**
 * GET /api/admin/bookings
 * Get all bookings for a date range (admin view)
 * Query params:
 * - startDate: ISO date string
 * - endDate: ISO date string
 */
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    // Build query
    let query = { status: { $ne: 'cancelled' } };

    if (startDate && endDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);

      query.$or = [
        { startDate: { $gte: start, $lte: end } },
        { endDate: { $gte: start, $lte: end } },
        { startDate: { $lte: start }, endDate: { $gte: end } }
      ];
    }

    // Get bookings with populated user data
    const bookings = await Booking.find(query)
      .populate('user', 'name email')
      .sort({ startDate: 1 })
      .lean();

    return NextResponse.json({
      success: true,
      bookings: bookings.map(booking => ({
        _id: booking._id,
        bookingNumber: booking.bookingNumber,
        service: booking.service,
        timeSlot: booking.timeSlot,
        cruiseType: booking.cruiseType,
        startDate: booking.startDate,
        endDate: booking.endDate,
        price: booking.price,
        status: booking.status,
        user: booking.user ? {
          name: booking.user.name,
          email: booking.user.email,
        } : null,
      })),
      count: bookings.length,
    });

  } catch (error) {
    console.error('❌ Error fetching admin bookings:', error);
    console.error('Error stack:', error.stack);
    return NextResponse.json(
      { 
        error: 'Failed to fetch bookings',
        message: error.message,
        details: error.toString()
      },
      { status: 500 }
    );
  }
}
