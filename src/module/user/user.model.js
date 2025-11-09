import { client } from "../../config/connection.js";


const database  =  client.db("dbUsers");
export const usersCollection = database.collection("users")