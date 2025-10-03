import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { getDatabase } from '../../../lib/mongodb';

export async function GET(request) {
  try {
    // Get token from Authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.userId;

    // Connect to database
    const db = await getDatabase();
    const bookings = await db.collection('bookings').find({ userId }).sort({ createdAt: -1 }).toArray();

    return NextResponse.json({ 
      success: true, 
      bookings: bookings.map(booking => ({
        _id: booking._id,
        bookingNumber: booking.bookingNumber,
        service: booking.service,
        timeOfDay: booking.timeOfDay,
        startDate: booking.startDate,
        endDate: booking.endDate,
        totalPrice: booking.totalPrice,
        status: booking.status || 'pending',
        createdAt: booking.createdAt
      }))
    });

  } catch (error) {
    console.error('Error fetching bookings:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
    
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
