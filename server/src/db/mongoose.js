import mongoose from 'mongoose';

const DEFAULT_OPTIONS = {
  autoIndex: false,
  maxPoolSize: 20,
  minPoolSize: 5,
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  retryWrites: true,
  w: 'majority'
};

export async function connectToDatabase(logger) {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://root:example@localhost:27017/app?authSource=admin&replicaSet=rs0';
  const dbName = process.env.MONGODB_DB || 'app';

  mongoose.set('strictQuery', true);

  const options = {
    dbName,
    ...DEFAULT_OPTIONS,
  };

  let attempt = 0;
  const maxAttempts = 10;
  const baseDelayMs = 500;

  while (attempt < maxAttempts) {
    try {
      await mongoose.connect(mongoUri, options);
      logger.info('Connected to MongoDB');
      return mongoose.connection;
    } catch (err) {
      attempt += 1;
      const delay = Math.min(30000, baseDelayMs * 2 ** attempt);
      logger.warn({ err, attempt, delay }, 'MongoDB connection failed, retrying');
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error('Failed to connect to MongoDB after multiple attempts');
}
