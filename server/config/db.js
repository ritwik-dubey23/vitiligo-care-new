import mongoose from 'mongoose';

let isMongoConnected = false;
let connectionAttempted = false;

function isPlaceholderMongoUri(uri) {
  if (!uri) return true;
  return (
    uri === 'MY_MONGODB_URI' ||
    uri.includes('<username>') ||
    uri.includes('<password>') ||
    uri.includes('<cluster>')
  );
}

export async function connectDatabase() {
  connectionAttempted = true;
  const mongoUri = process.env.MONGODB_URI?.trim();

  if (isPlaceholderMongoUri(mongoUri)) {
    isMongoConnected = false;
    console.info(
      '[Database] MONGODB_URI not configured yet. Using private server-side preview storage (./data/clinic-store.json).'
    );
    return { connected: false, mode: 'local' };
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isMongoConnected = true;
    console.info('[Database] Connected to MongoDB via Mongoose.');
    return { connected: true, mode: 'mongodb' };
  } catch (err) {
    isMongoConnected = false;
    console.error('[Database] MongoDB connection failed:', err.message);
    return { connected: false, mode: 'error', error: err.message };
  }
}

export function getDatabaseStatus() {
  if (isMongoConnected && mongoose.connection.readyState === 1) {
    return 'mongodb';
  }
  const mongoUri = process.env.MONGODB_URI?.trim();
  if (isPlaceholderMongoUri(mongoUri)) {
    return 'local_preview';
  }
  return connectionAttempted ? 'mongodb_unavailable' : 'pending';
}

export function isUsingMongo() {
  return isMongoConnected && mongoose.connection.readyState === 1;
}
