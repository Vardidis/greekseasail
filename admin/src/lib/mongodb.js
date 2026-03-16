/**
 * MongoDB Connection Manager for Admin App
 * Connects to the same database as the main app using Mongoose
 */

// Simple default export for Mongoose connection
// The actual connection is managed by Mongoose models
export default async function connectDB() {
  // Mongoose models handle their own connection
  // through the SuperUser model's connection initialization
  return true;
}
