import mongoose from 'mongoose';

export async function connectDatabase() {
  const { MONGODB_URI } = process.env;

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is required to connect to MongoDB.');
  }

  await mongoose.connect(MONGODB_URI, { dbName: 'smart_healthcare' });
  console.log('Connected to MongoDB.');
}
