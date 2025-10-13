import { MongoClient } from 'mongodb';

/**
 * MongoDB Connection Manager
 * Single Responsibility: Manages MongoDB connections for serverless architecture
 * Security: Implements connection security and error handling
 */

// MongoDB connection configuration
const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || 'triada';

/**
 * Default export for Mongoose-style connection
 * This is a no-op function since Mongoose models handle their own connection
 * through the User model's connection initialization
 */
export default async function connectDB() {
  // This is a no-op function since Mongoose models handle their own connection
  // through the User model's connection initialization
  return true;
}

// Connection options for security and performance (MongoDB v5 compatible)
const options = {
  maxPoolSize: 10, // Maintain up to 10 socket connections
  serverSelectionTimeoutMS: 30000, // Keep trying to send operations for 30 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
  connectTimeoutMS: 30000, // Connection timeout
  // Security options
  authSource: 'admin',
  tls: true,
  tlsAllowInvalidCertificates: false,
};

// Global variable to cache the connection
let cached = global.mongo;

if (!cached) {
  cached = global.mongo = { conn: null, promise: null };
}

/**
 * Connect to MongoDB
 * @returns {Promise<MongoClient>} MongoDB client
 */
export async function connectToDatabase() {
  console.log('🔍 Attempting to connect to MongoDB...');
  console.log('📋 MONGODB_URI exists:', !!MONGODB_URI);
  console.log('📋 MONGODB_URI starts with:', MONGODB_URI ? MONGODB_URI.substring(0, 20) + '...' : 'undefined');
  
  // Validate environment variables
  if (!MONGODB_URI) {
    console.error('❌ MONGODB_URI is not defined');
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
  }

  if (cached.conn) {
    console.log('✅ Using cached MongoDB connection');
    return cached.conn;
  }

  if (!cached.promise) {
    console.log('🔄 Creating new MongoDB connection...');
    try {
      cached.promise = MongoClient.connect(MONGODB_URI, options).then((client) => {
        console.log('🔗 MongoDB client created, testing connection...');
        // Test the connection
        return client.db().admin().ping().then(() => {
          console.log('✅ MongoDB connected successfully');
          return client;
        }).catch((pingError) => {
          console.error('❌ MongoDB ping failed:', pingError);
          throw pingError;
        });
      }).catch((connectError) => {
        console.error('❌ MongoDB connection failed:', connectError);
        throw connectError;
      });
    } catch (error) {
      console.error('❌ MongoDB connection error:', error);
      throw new Error(`Failed to connect to MongoDB: ${error.message}`);
    }
  }

  try {
    console.log('⏳ Waiting for MongoDB connection...');
    cached.conn = await cached.promise;
    console.log('✅ MongoDB connection established');
  } catch (error) {
    console.error('❌ Failed to establish MongoDB connection:', error);
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

/**
 * Get database instance
 * @param {string} dbName - Database name (optional)
 * @returns {Promise<Db>} Database instance
 */
export async function getDatabase(dbName = MONGODB_DB) {
  console.log('📊 Getting database:', dbName);
  const client = await connectToDatabase();
  const db = client.db(dbName);
  console.log('✅ Database instance created:', dbName);
  return db;
}

/**
 * Get collection instance
 * @param {string} collectionName - Collection name
 * @param {string} dbName - Database name (optional)
 * @returns {Promise<Collection>} Collection instance
 */
export async function getCollection(collectionName, dbName = MONGODB_DB) {
  const db = await getDatabase(dbName);
  return db.collection(collectionName);
}

/**
 * Safe database operation wrapper
 * @param {Function} operation - Database operation function
 * @param {string} operationName - Name of the operation for logging
 * @returns {Promise<any>} Operation result
 */
export async function safeDbOperation(operation, operationName = 'Database Operation') {
  try {
    const result = await operation();
    return { success: true, data: result };
  } catch (error) {
    console.error(`${operationName} failed:`, error);
    
    // Handle specific MongoDB errors
    if (error.name === 'MongoServerError') {
      switch (error.code) {
        case 11000:
          return { 
            success: false, 
            error: 'Duplicate entry found', 
            code: 'DUPLICATE_ERROR' 
          };
        case 11001:
          return { 
            success: false, 
            error: 'Duplicate key error', 
            code: 'DUPLICATE_KEY_ERROR' 
          };
        default:
          return { 
            success: false, 
            error: 'Database server error', 
            code: 'SERVER_ERROR' 
          };
      }
    }
    
    return { 
      success: false, 
      error: 'Database operation failed', 
      code: 'OPERATION_ERROR' 
    };
  }
}

/**
 * Database query builder with security measures
 */
export class QueryBuilder {
  constructor(collection) {
    this.collection = collection;
    this.query = {};
    this.options = {};
  }

  /**
   * Add filter to query
   * @param {object} filter - MongoDB filter
   * @returns {QueryBuilder} This instance for chaining
   */
  where(filter) {
    this.query = { ...this.query, ...filter };
    return this;
  }

  /**
   * Add sorting
   * @param {object} sort - MongoDB sort criteria
   * @returns {QueryBuilder} This instance for chaining
   */
  sort(sort) {
    this.options.sort = sort;
    return this;
  }

  /**
   * Add limit
   * @param {number} limit - Maximum number of documents
   * @returns {QueryBuilder} This instance for chaining
   */
  limit(count) {
    this.options.limit = count;
    return this;
  }

  /**
   * Add skip
   * @param {number} skip - Number of documents to skip
   * @returns {QueryBuilder} This instance for chaining
   */
  skip(count) {
    this.options.skip = count;
    return this;
  }

  /**
   * Execute find query
   * @returns {Promise<Array>} Query results
   */
  async find() {
    return await safeDbOperation(
      () => this.collection.find(this.query, this.options).toArray(),
      'Find Query'
    );
  }

  /**
   * Execute findOne query
   * @returns {Promise<object|null>} Query result
   */
  async findOne() {
    return await safeDbOperation(
      () => this.collection.findOne(this.query, this.options),
      'FindOne Query'
    );
  }

  /**
   * Execute count query
   * @returns {Promise<number>} Document count
   */
  async count() {
    return await safeDbOperation(
      () => this.collection.countDocuments(this.query),
      'Count Query'
    );
  }
}

/**
 * Create query builder for collection
 * @param {string} collectionName - Collection name
 * @param {string} dbName - Database name (optional)
 * @returns {Promise<QueryBuilder>} Query builder instance
 */
export async function createQueryBuilder(collectionName, dbName = MONGODB_DB) {
  const collection = await getCollection(collectionName, dbName);
  return new QueryBuilder(collection);
}

/**
 * Database indexes for performance
 */
export const createIndexes = async () => {
  try {
    const db = await getDatabase();
    
    // Users collection indexes
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('users').createIndex({ createdAt: -1 });
    
    // Bookings collection indexes
    await db.collection('bookings').createIndex({ userId: 1 });
    await db.collection('bookings').createIndex({ date: 1 });
    await db.collection('bookings').createIndex({ status: 1 });
    await db.collection('bookings').createIndex({ createdAt: -1 });
    
    // Services collection indexes
    await db.collection('services').createIndex({ name: 1 });
    await db.collection('services').createIndex({ category: 1 });
    await db.collection('services').createIndex({ active: 1 });
    
    console.log('Database indexes created successfully');
  } catch (error) {
    console.error('Failed to create indexes:', error);
  }
};
