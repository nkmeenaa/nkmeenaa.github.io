import { MongoClient } from 'mongodb';

let clientPromise = globalThis.mongoClientPromise;

export default async function getMongoDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is required.');
  }

  if (!clientPromise) {
    const client = new MongoClient(uri);
    clientPromise = client.connect().catch((error) => {
      clientPromise = undefined;
      globalThis.mongoClientPromise = undefined;
      throw error;
    });
    globalThis.mongoClientPromise = clientPromise;
  }

  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB || 'personal_web');
}
