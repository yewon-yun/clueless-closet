import { MongoClient } from "mongodb";

/* Create connection to the mongdb */
export async function connect() {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("Missing Mongo_URI");
    
    const client = new MongoClient(uri);
    await client.connect();
    return client.db("clueless_closet");
}

/* calls the connect and actually brings the collection*/
export async function getCollection(collectionName: string) {
    const db = await connect();
    return db.collection(collectionName);
}