import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { getDatabase } from '../../../../lib/mongodb';

export async function POST(request) {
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

    // Get booking data from request
    const { service, timeOfDay, startDate, endDate } = await request.json();

    // Validate
    if (!service || !startDate || !endDate) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (service === 'daily' && !timeOfDay) {
      return NextResponse.json({ error: 'Time of day required for daily cruise' }, { status: 400 });
    }

    // Calculate price
    let totalPrice = 0;
    if (service === 'daily') {
      totalPrice = timeOfDay === 'day' ? 450 : 300;
    } else if (service === 'weekly') {
      totalPrice = 2100; // 7 days
    }

    // Connect to database
    const db = await getDatabase();
    
    // Generate booking number
    const bookingCount = await db.collection('bookings').countDocuments();
    const bookingNumber = `TRD${String(bookingCount + 1).padStart(4, '0')}`;
    
    const booking = {
      bookingNumber,
      userId,
      service,
      timeOfDay: timeOfDay || null,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      totalPrice,
      status: 'confirmed',
      paymentMethod: 'temp_bypass',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('bookings').insertOne(booking);

    return NextResponse.json({ 
      success: true, 
      booking: {
        _id: result.insertedId,
        bookingNumber,
        service,
        timeOfDay,
        startDate,
        endDate,
        totalPrice,
        status: 'confirmed'
      }
    });

  } catch (error) {
    console.error('Error creating booking:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
    
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
