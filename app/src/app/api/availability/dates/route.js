import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/mongodb';
import Booking from '../../../../models/Booking';

/**
 * GET /api/availability/dates
 * Get unavailable and partially available dates for a date range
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

    // Validation
    if (!startDate || !endDate) {
      return NextResponse.json(
        { error: 'Start date and end date are required' },
        { status: 400 }
      );
    }

    // Get unavailable dates
    const result = await Booking.getUnavailableDates(startDate, endDate);

    return NextResponse.json({
      success: true,
      startDate,
      endDate,
      unavailableDates: result.unavailableDates,
      partiallyAvailableDates: result.partiallyAvailableDates,
    });

  } catch (error) {
    console.error('Error getting unavailable dates:', error);
    return NextResponse.json(
      { 
        error: 'Failed to get unavailable dates',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

