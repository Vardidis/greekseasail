import { NextResponse } from 'next/server';
import { getDatabase } from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { createTokenResponse, createErrorResponse, createSuccessResponse } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const db = await getDatabase();
    const { googleToken } = await request.json();

    if (!googleToken) {
      return createErrorResponse('Google token is required', 400);
    }

    // Verify Google token
    const googleResponse = await fetch(
      `https://www.googleapis.com/oauth2/v3/tokeninfo?access_token=${googleToken}`
    );

    if (!googleResponse.ok) {
      return createErrorResponse('Invalid Google token', 401);
    }

    const googleUser = await googleResponse.json();

    // Check if user exists by Google ID
    let user = await User.findOne({ googleId: googleUser.sub });

    if (user) {
      // Update last login
      user.lastLogin = new Date();
      await user.save();
    } else {
      // Check if user exists by email
      user = await User.findOne({ email: googleUser.email });
      
      if (user) {
        // Link Google account to existing user
        user.googleId = googleUser.sub;
        user.googleProfile = {
          picture: googleUser.picture,
          verified_email: googleUser.email_verified
        };
        user.isEmailVerified = googleUser.email_verified || user.isEmailVerified;
        user.lastLogin = new Date();
        await user.save();
      } else {
        // Create new user
        user = new User({
          name: googleUser.name,
          email: googleUser.email,
          googleId: googleUser.sub,
          googleProfile: {
            picture: googleUser.picture,
            verified_email: googleUser.email_verified
          },
          isEmailVerified: googleUser.email_verified,
          lastLogin: new Date()
        });
        await user.save();
      }
    }

    // Check if user is active
    if (!user.isActive) {
      return createErrorResponse('Account is deactivated', 403);
    }

    // Generate token and return response
    const response = createTokenResponse(user);
    
    return createSuccessResponse(response);

  } catch (error) {
    console.error('Google auth error:', error);
    return createErrorResponse('Internal server error', 500);
  }
}
