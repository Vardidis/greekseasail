import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '../../../../../lib/mongodb';
import SuperUser from '../../../../../models/SuperUser';

export async function POST(request) {
  try {
    await connectDB();

    const { email, password } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email και κωδικός απαιτούνται' },
        { status: 400 }
      );
    }

    // Find superuser
    const superUser = await SuperUser.findOne({ email: email.toLowerCase() });
    
    if (!superUser) {
      return NextResponse.json(
        { error: 'Λάθος στοιχεία σύνδεσης' },
        { status: 401 }
      );
    }

    // Check if account is active
    if (!superUser.isActive) {
      return NextResponse.json(
        { error: 'Ο λογαριασμός είναι ανενεργός' },
        { status: 403 }
      );
    }

    // Verify password
    const isValidPassword = await superUser.comparePassword(password);
    
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Λάθος στοιχεία σύνδεσης' },
        { status: 401 }
      );
    }

    // Update last login
    superUser.lastLogin = new Date();
    await superUser.save();

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: superUser._id,
        email: superUser.email,
        role: superUser.role,
        type: 'superuser'
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return success with token and user data
    return NextResponse.json({
      success: true,
      token,
      user: {
        id: superUser._id,
        email: superUser.email,
        name: superUser.name,
        role: superUser.role,
      }
    });

  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { error: 'Σφάλμα σύνδεσης' },
      { status: 500 }
    );
  }
}

