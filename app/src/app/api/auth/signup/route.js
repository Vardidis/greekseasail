import { NextResponse } from 'next/server';
import { getDatabase } from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { createTokenResponse, createErrorResponse, createSuccessResponse } from '../../../../lib/auth';
import mongoose from 'mongoose';

export async function POST(request) {
  console.log('🚀 Signup API called');
  try {
    console.log('📋 Checking Mongoose connection state:', mongoose.connection.readyState);
    console.log('📋 Mongoose connection states: 0=disconnected, 1=connected, 2=connecting, 3=disconnecting');
    
    // Ensure Mongoose is connected
    if (mongoose.connection.readyState !== 1) {
      console.log('🔄 Mongoose not connected, attempting to connect...');
      await mongoose.connect(process.env.MONGODB_URI, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 30000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 30000,
        authSource: 'admin',
        tls: true,
        tlsAllowInvalidCertificates: false,
      });
      console.log('✅ Mongoose connected successfully');
    } else {
      console.log('✅ Mongoose already connected');
    }
    
    const { name, email, password, phone, countryCode } = await request.json();
    console.log('📝 Signup data received:', { name, email, phone, countryCode, passwordLength: password?.length });

    // Validation
    if (!name || !email || !password) {
      console.log('❌ Validation failed: missing required fields');
      return createErrorResponse('Name, email, and password are required', 400);
    }

    if (password.length < 6) {
      console.log('❌ Validation failed: password too short');
      return createErrorResponse('Password must be at least 6 characters long', 400);
    }

    console.log('🔍 Checking if user already exists...');
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('❌ User already exists');
      return createErrorResponse('User with this email already exists', 409);
    }
    console.log('✅ User does not exist, proceeding with creation');

    // Create new user
    const userData = {
      name,
      email,
      password,
      ...(phone && { phone }),
      ...(countryCode && { countryCode })
    };

    console.log('👤 Creating new user...');
    const user = new User(userData);
    await user.save();
    console.log('✅ User created successfully:', user._id);

    // Generate token and return response
    const response = createTokenResponse(user);
    console.log('🎉 Signup completed successfully');
    
    return createSuccessResponse(response, 201);

  } catch (error) {
    console.error('❌ Signup error:', error);
    console.error('❌ Error name:', error.name);
    console.error('❌ Error message:', error.message);
    console.error('❌ Error code:', error.code);
    
    if (error.code === 11000) {
      return createErrorResponse('User with this email already exists', 409);
    }
    
    return createErrorResponse('Internal server error', 500);
  }
}
