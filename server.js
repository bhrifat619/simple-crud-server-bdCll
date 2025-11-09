import app from "./app.js";
import { connectDB } from "./src/config/connection.js";

import "./src/config/envConfig.js"

const port = process.env.PORT || 5000;

const startServer = async () =>{
    await connectDB();
    app.listen(port, ()=>(console.log("server is running locally")))
}

startServer();