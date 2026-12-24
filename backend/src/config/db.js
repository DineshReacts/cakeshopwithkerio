import mongoose from 'mongoose';

const DEFAULT_SERVER_SELECTION_TIMEOUT_MS = 10000;

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri || !uri.trim()) {
    throw new Error(
      'MONGODB_URI is not defined. Add it to backend/.env (or Render Environment Variables).'
    );
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(uri.trim(), {
    serverSelectionTimeoutMS: DEFAULT_SERVER_SELECTION_TIMEOUT_MS,
  });

  console.log(`[MongoDB] Connected to database: ${mongoose.connection.name}`);
  return mongoose.connection;
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
    console.log('[MongoDB] Disconnected cleanly.');
  }
}

export function getDBStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] || 'unknown';
}
