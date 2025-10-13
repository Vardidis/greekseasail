import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '../../../../../lib/mongodb';
import SuperUser from '../../../../../models/SuperUser';

export async function GET(request) {
  try {
    await connectDB();

    // Get token from Authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Δεν βρέθηκε token πιστοποίησης' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return NextResponse.json(
        { error: 'Μη έγκυρο token' },
        { status: 401 }
      );
    }

    // Check if it's a superuser token
    if (decoded.type !== 'superuser') {
      return NextResponse.json(
        { error: 'Μη εξουσιοδοτημένη πρόσβαση' },
        { status: 403 }
      );
    }

    // Get superuser from database
    const superUser = await SuperUser.findById(decoded.userId);

    if (!superUser) {
      return NextResponse.json(
        { error: 'Ο χρήστης δεν βρέθηκε' },
        { status: 404 }
      );
    }

    if (!superUser.isActive) {
      return NextResponse.json(
        { error: 'Ο λογαριασμός είναι ανενεργός' },
        { status: 403 }
      );
    }

    // Return user data
    return NextResponse.json({
      success: true,
      user: {
        id: superUser._id,
        email: superUser.email,
        name: superUser.name,
        role: superUser.role,
      }
    });

  } catch (error) {
    console.error('Get admin user error:', error);
    return NextResponse.json(
      { error: 'Σφάλμα ανάκτησης χρήστη' },
      { status: 500 }
    );
  }
}

