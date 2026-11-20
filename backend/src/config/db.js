const mongoose = require('mongoose');

/**
 * Connect to MongoDB.
 * Concept: one shared connection for the whole API process.
 * Career tip: production apps almost always use a connection string from env vars, never hard-coded.
 *
 * Learning shortcut: set MONGODB_URI=memory to use an in-memory DB (no Atlas install needed).
 * Data disappears when the server stops — perfect for practice, not for real storage.
 */
async function connectDB() {
  let uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Copy backend/.env.example to backend/.env and fill it in.');
  }

  if (uri === 'memory') {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    uri = mongod.getUri('notesapp');
    console.log('Using in-memory MongoDB (data resets when server stops)');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

module.exports = connectDB;
