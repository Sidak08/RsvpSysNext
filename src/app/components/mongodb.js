import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const options = {};

let connectionPromise;

const getClientPromise = () => {
  if (!uri) {
    throw new Error("MONGODB_URI must be configured before accessing the database");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = new MongoClient(uri, options).connect();
    }
    return global._mongoClientPromise;
  }

  if (!connectionPromise) {
    connectionPromise = new MongoClient(uri, options).connect();
  }

  return connectionPromise;
};

const clientPromise = {
  then(onFulfilled, onRejected) {
    return getClientPromise().then(onFulfilled, onRejected);
  },
};

export default clientPromise;
