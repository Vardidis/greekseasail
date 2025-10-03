import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getDatabase } from '../../../../lib/mongodb';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request) {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature');

  let event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 });
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    
    try {
      // Save booking to database
      const db = await getDatabase();
      
      // Generate booking number
      const bookingCount = await db.collection('bookings').countDocuments();
      const bookingNumber = `TRD${String(bookingCount + 1).padStart(4, '0')}`;
      
      const booking = {
        bookingNumber,
        userId: session.metadata?.userId || null,
        service: session.metadata?.service,
        timeOfDay: session.metadata?.timeOfDay || null,
        startDate: new Date(session.metadata?.startDate),
        endDate: new Date(session.metadata?.endDate),
        totalPrice: session.amount_total / 100, // Convert from cents
        status: 'confirmed',
        stripeSessionId: session.id,
        paymentIntentId: session.payment_intent,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await db.collection('bookings').insertOne(booking);
      
      console.log('Booking saved:', bookingNumber);
    } catch (error) {
      console.error('Error saving booking:', error);
      return NextResponse.json({ error: 'Failed to save booking' }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
