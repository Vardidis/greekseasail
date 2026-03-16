import { NextResponse } from 'next/server';
import connectDB from '../../../../lib/mongodb';
import SuperUser from '../../../../models/SuperUser';

export async function POST(request) {
  try {
    await connectDB();

    // Check if superuser already exists
    const existingSuperUser = await SuperUser.findOne({ email: 'admin@gss.com' });
    
    if (existingSuperUser) {
      return NextResponse.json({
        success: true,
        message: 'Ο superuser υπάρχει ήδη',
        user: {
          email: existingSuperUser.email,
          name: existingSuperUser.name,
          role: existingSuperUser.role,
        }
      });
    }

    // Create new superuser
    const superUser = new SuperUser({
      email: 'admin@gss.com',
      password: '123456789',
      name: 'Admin GSS',
      role: 'superadmin',
      isActive: true,
    });

    await superUser.save();

    return NextResponse.json({
      success: true,
      message: 'Ο superuser δημιουργήθηκε επιτυχώς',
      user: {
        email: superUser.email,
        name: superUser.name,
        role: superUser.role,
      }
    });

  } catch (error) {
    console.error('Seed superuser error:', error);
    return NextResponse.json(
      { 
        error: 'Σφάλμα δημιουργίας superuser',
        message: error.message
      },
      { status: 500 }
    );
  }
}

// Also support GET for easy browser access
export async function GET(request) {
  return POST(request);
}

