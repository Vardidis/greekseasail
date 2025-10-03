import { NextResponse } from 'next/server';
import { getCollection } from '../../../lib/mongodb';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body || {};

    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const headers = Object.fromEntries(request.headers);
    const ip = headers['x-forwarded-for'] || headers['x-real-ip'] || null;
    const userAgent = headers['user-agent'] || null;

    const contacts = await getCollection('contacts');
    const doc = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      message: String(message).trim(),
      meta: { ip, userAgent },
      createdAt: new Date(),
      status: 'new',
    };

    const result = await contacts.insertOne(doc);

    return NextResponse.json({ success: true, id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error('Contact submission failed:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}


