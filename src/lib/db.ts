import { connect } from "mongoose";

const mongo_url = process.env.MONGODB_URL;
if (!mongo_url) {
  console.log("MONGODB_URL is not found");
  //throw new Error("MONGODB_URL is not defined in environment variables");
}
let cache = global.mongoose;
if (!cache) {
  cache = global.mongoose = { conn: null, promise: null };
}
const connectDb = async () => {
  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = connect(mongo_url!).then((c) => c.connection);
  }
  try {
    cache.conn = await cache.promise;
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
  return cache.conn;
};

export default connectDb;
