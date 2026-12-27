import mongoose from 'mongoose';

let isMongoConnected = false;
let connectionAttempted = false;

export function getTargetDatabaseName() {
  return process.env.MONGODB_DB_NAME?.trim() || 'vitiligo_care';
}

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
  const dbName = getTargetDatabaseName();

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
      dbName,
      serverSelectionTimeoutMS: 6000,
    });
    isMongoConnected = true;
    console.info(`[Database] Connected to MongoDB database "${mongoose.connection.name}".`);
    return { connected: true, mode: 'mongodb', dbName: mongoose.connection.name };
  } catch (err) {
    isMongoConnected = false;
    const msg = String(err?.message || '');
    if (/bad auth|authentication failed/i.test(msg)) {
      console.warn(
        '[Database] MongoDB authentication failed. Please verify the username, URL-encoded password, and cluster permissions in MONGODB_URI under Settings > Secrets.'
      );
    } else if (/ECONNREFUSED|ENOTFOUND|querySrv|timed out/i.test(msg)) {
      console.warn(
        '[Database] MongoDB host unreachable. Please verify network access/IP allowlist and cluster URL in MONGODB_URI.'
      );
    } else {
      console.warn('[Database] MongoDB connection unavailable:', msg);
    }
    return { connected: false, mode: 'error', error: msg };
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

export function getConnectedDatabaseName() {
  if (isMongoConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection.name || getTargetDatabaseName();
  }
  return null;
}

export function isUsingMongo() {
  return isMongoConnected && mongoose.connection.readyState === 1;
}
