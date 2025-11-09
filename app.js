import express from 'express'
import cors from "cors"
import userRoutes from "./src/module/user/user.route.js"

const app = express();

app.use(cors())
app.use(express.json())

// route
app.use("/users", userRoutes);

app.get("/",(req,res)=>{
    res.send("server is running")
});

export default app