import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import jwt from 'jsonwebtoken';

export async function POST(request) {
  try {
    const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
    if (!STRIPE_SECRET_KEY) {
      return NextResponse.json({ success: false, error: 'Missing STRIPE_SECRET_KEY' }, { status: 500 });
    }

    const stripe = new Stripe(STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });

    // Get user from token
    const authHeader = request.headers.get('authorization');
    let userId = null;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const token = authHeader.substring(7);
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        userId = decoded.userId;
      } catch (error) {
        // Continue without user ID for guest bookings
        console.log('Invalid token, proceeding as guest');
      }
    }

    let service, startDate, endDate, timeOfDay;
    try {
      const contentType = request.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        return NextResponse.json({ success: false, error: 'Content-Type must be application/json' }, { status: 415 });
      }
      const body = await request.json();
      if (!body || typeof body !== 'object') {
        return NextResponse.json({ success: false, error: 'Invalid JSON body' }, { status: 400 });
      }
      ({ service, startDate, endDate, timeOfDay } = body);
    } catch (e) {
      return NextResponse.json({ success: false, error: 'Malformed JSON body' }, { status: 400 });
    }

    // Basic validation
    if (!service || !['daily', 'weekly'].includes(service)) {
      return NextResponse.json({ success: false, error: 'Invalid service' }, { status: 400 });
    }

    // Dates validation
    const isValidDate = (v) => v && !Number.isNaN(new Date(v).getTime());
    if (service === 'daily') {
      if (!isValidDate(startDate)) {
        return NextResponse.json({ success: false, error: 'Missing or invalid date' }, { status: 400 });
      }
    } else if (service === 'weekly') {
      if (!isValidDate(startDate) || !isValidDate(endDate)) {
        return NextResponse.json({ success: false, error: 'Missing or invalid start/end date' }, { status: 400 });
      }
      const sd = new Date(startDate);
      const ed = new Date(endDate);
      if (ed < sd) {
        return NextResponse.json({ success: false, error: 'End date cannot be before start date' }, { status: 400 });
      }
      // Enforce 7 days window (start + 6)
      const expected = new Date(sd);
      expected.setDate(expected.getDate() + 6);
      const sameDay = expected.toDateString() === ed.toDateString();
      if (!sameDay) {
        return NextResponse.json({ success: false, error: 'Weekly cruise must be 7 days (start + 6)' }, { status: 400 });
      }
    }

    // Decide price based on service
    const amount = service === 'daily' ? 45000 : 30000; // in cents (EUR)
    if (amount <= 0) {
      return NextResponse.json({ success: false, error: 'Invalid amount' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: service === 'daily' ? 'Ημερήσια Κρουαζιέρα' : 'Βραδινή Κρουαζιέρα',
              metadata: { startDate: startDate || '', endDate: endDate || '' },
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/our-ship?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/our-ship?status=cancelled`,
      metadata: { 
        service, 
        startDate: startDate || '', 
        endDate: endDate || '', 
        timeOfDay: timeOfDay || '',
        userId: userId || ''
      },
    });

    return NextResponse.json({ success: true, url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    // Stripe-specific error message (masked)
    return NextResponse.json({ success: false, error: 'Checkout session error. Please try again.' }, { status: 500 });
  }
}


