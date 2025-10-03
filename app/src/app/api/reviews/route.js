import { NextResponse } from 'next/server';
import { getDatabase } from '../../../lib/mongodb';

/**
 * GET /api/reviews
 * Fetches all reviews from the reviews collection
 */
export async function GET() {
  try {
    const db = await getDatabase();
    const reviews = await db.collection('reviews').find({}).toArray();
    
    return NextResponse.json({
      success: true,
      data: reviews,
      count: reviews.length
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch reviews',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/reviews
 * Creates a new review in the reviews collection
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, rating, comment, date } = body;

    // Validate required fields
    if (!name || !rating || !comment) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required fields: name, rating, comment' 
        },
        { status: 400 }
      );
    }

    // Validate rating (1-5)
    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Rating must be between 1 and 5' 
        },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const review = {
      name,
      rating: parseInt(rating),
      comment,
      date: date || new Date().toISOString(),
      createdAt: new Date()
    };

    const result = await db.collection('reviews').insertOne(review);
    
    return NextResponse.json({
      success: true,
      data: { ...review, _id: result.insertedId }
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create review',
        message: error.message 
      },
      { status: 500 }
    );
  }
}
