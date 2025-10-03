import { NextResponse } from 'next/server';
import { getDatabase } from '../../../lib/mongodb';

export async function GET() {
  console.log('🧪 Testing MongoDB connection...');
  
  try {
    console.log('📋 Getting database connection...');
    const db = await getDatabase();
    console.log('✅ Database connection established');
    
    console.log('🔍 Testing database ping...');
    const pingResult = await db.admin().ping();
    console.log('✅ Database ping successful:', pingResult);
    
    console.log('📊 Getting database stats...');
    const stats = await db.stats();
    console.log('✅ Database stats:', {
      db: stats.db,
      collections: stats.collections,
      dataSize: stats.dataSize,
      indexSize: stats.indexSize
    });
    
    console.log('🔍 Listing collections...');
    const collections = await db.listCollections().toArray();
    console.log('✅ Collections found:', collections.map(c => c.name));
    
    return NextResponse.json({
      success: true,
      message: 'MongoDB connection successful',
      data: {
        ping: pingResult,
        database: stats.db,
        collections: collections.map(c => c.name),
        stats: {
          collections: stats.collections,
          dataSize: stats.dataSize,
          indexSize: stats.indexSize
        }
      }
    });
    
  } catch (error) {
    console.error('❌ MongoDB test failed:', error);
    console.error('❌ Error name:', error.name);
    console.error('❌ Error message:', error.message);
    console.error('❌ Error code:', error.code);
    
    return NextResponse.json({
      success: false,
      error: 'MongoDB connection failed',
      details: {
        name: error.name,
        message: error.message,
        code: error.code
      }
    }, { status: 500 });
  }
}