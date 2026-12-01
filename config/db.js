const mongoose = require('mongoose');

// Cached connection so Vercel serverless functions reuse it between requests
const cached = global._mongo || (global._mongo = { conn: null, promise: null });

module.exports = async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) cached.promise = mongoose.connect(process.env.MONGO_URI, { bufferCommands: false });
  cached.conn = await cached.promise;
  return cached.conn;
};
