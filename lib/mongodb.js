import mongoose from "mongoose";

const globalForMongoose =
  /** @type {typeof globalThis & { mongoose?: { conn: any, promise: Promise<any> | null, warned?: boolean } }} */ (
    globalThis
  );

const cached =
  globalForMongoose.mongoose ||
  (globalForMongoose.mongoose = { conn: null, promise: null, warned: false });

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim());
}

/**
 * Cached Mongoose connection helper for Next.js App Router hot-reloads
 * and serverless invocations. Returns `null` cleanly if `MONGODB_URI` is unset.
 */
export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    if (!cached.warned) {
      console.warn(
        "[NyayaBrief] MONGODB_URI is not configured yet. Using local .data/ JSON fallback until .env.local is set."
      );
      cached.warned = true;
    }
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
      })
      .then((mongooseInstance) => mongooseInstance)
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectToDatabase;
