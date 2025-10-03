import { NextResponse } from 'next/server';
import { getDatabase } from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { verifyAuth, createErrorResponse, createSuccessResponse } from '../../../../lib/auth';

export async function GET(request) {
  try {
    const db = await getDatabase();
    
    // Verify authentication
    const authResult = verifyAuth(request);
    if (authResult.error) {
      return createErrorResponse(authResult.error, authResult.status);
    }

    // Get user from database
    const user = await User.findById(authResult.user.id);
    if (!user) {
      return createErrorResponse('User not found', 404);
    }

    if (!user.isActive) {
      return createErrorResponse('Account is deactivated', 403);
    }

    return createSuccessResponse({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        countryCode: user.countryCode,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        preferences: user.preferences,
        profile: user.profile,
        lastLogin: user.lastLogin
      }
    });

  } catch (error) {
    console.error('Get user error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}

export async function PUT(request) {
  try {
    const db = await getDatabase();
    
    // Verify authentication
    const authResult = verifyAuth(request);
    if (authResult.error) {
      return createErrorResponse(authResult.error, authResult.status);
    }

    const updates = await request.json();
    
    // Remove fields that shouldn't be updated directly
    delete updates.password;
    delete updates.googleId;
    delete updates.role;
    delete updates.isActive;

    // Update user
    const user = await User.findByIdAndUpdate(
      authResult.user.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!user) {
      return createErrorResponse('User not found', 404);
    }

    return createSuccessResponse({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        countryCode: user.countryCode,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        preferences: user.preferences,
        profile: user.profile
      }
    });

  } catch (error) {
    console.error('Update user error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}
