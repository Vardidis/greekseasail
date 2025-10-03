import { NextResponse } from 'next/server';
import { getDatabase } from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { createTokenResponse, createErrorResponse, createSuccessResponse } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const db = await getDatabase();
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return createErrorResponse('Email and password are required', 400);
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return createErrorResponse('Invalid email or password', 401);
    }

    // Check if user is active
    if (!user.isActive) {
      return createErrorResponse('Account is deactivated', 403);
    }

    // Compare password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return createErrorResponse('Invalid email or password', 401);
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token and return response
    const response = createTokenResponse(user);
    
    return createSuccessResponse(response);

  } catch (error) {
    console.error('Signin error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}
