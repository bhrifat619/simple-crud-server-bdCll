import dotenv from 'dotenv'
dotenv.config();
// const { MongoClient, ServerApiVersion } = require('mongodb');
import { MongoClient, ServerApiVersion} from "mongodb"
const uri = `mongodb+srv://${process.env.DB_user}:${process.env.DB_pass}@cluster0.xwakput.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
export const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

export async function connectDB() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // console.log("DB connection failed from connection");
  }
}

