import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '../../../lib/mongodb';
import Booking from '../../../models/Booking';

export async function GET(request) {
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
    const userId = decoded.userId;

    // Get bookings for the user
    const bookings = await Booking.find({ user: userId })
      .sort({ createdAt: -1 })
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
        paymentStatus: booking.paymentStatus,
        paymentMethod: booking.paymentMethod,
        createdAt: booking.createdAt,
        updatedAt: booking.updatedAt,
      }))
    });

  } catch (error) {
    console.error('Error fetching bookings:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
    
    return NextResponse.json({ 
      error: 'Failed to fetch bookings',
      message: error.message
    }, { status: 500 });
  }
}
