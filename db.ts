import { MongoClient } from "mongodb";

/* This is a single shared MongoClient kept on globalThis, and I did it because every call used to open a brand new connection,
   which can use up Atlas's connection limit, and globalThis keeps it alive across hot reloads in dev */
const globalForMongo = globalThis as unknown as {
    mongoClientPromise?: Promise<MongoClient>;
};

/* Create (or reuse) the connection to the mongodb */
export async function connect() {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("Missing MONGO_URI");

    if (!globalForMongo.mongoClientPromise) {
        globalForMongo.mongoClientPromise = new MongoClient(uri)
            .connect()
            .catch((error) => {
                // forget a failed attempt so the next call can try again
                globalForMongo.mongoClientPromise = undefined;
                throw error;
            });
    }

    const client = await globalForMongo.mongoClientPromise;
    return client.db("clueless_closet");
}

/* calls the connect and actually brings the collection*/
export async function getCollection(collectionName: string) {
    const db = await connect();
    return db.collection(collectionName);
}