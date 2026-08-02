import "dotenv/config";
import express from 'express';
import mongoose from "mongoose";
import { createServer } from "node:http";
import cors from "cors";
import { connectTOsocket } from './src/controllers/socketManager.js';
import userRoutes from "./src/routes/user.routes.js";
import { Server } from "socket.io";

const port = process.env.PORT || 5000;
const app = express();
const httpServer = createServer(app);
connectTOsocket(httpServer);
const io = new Server(httpServer);

app.set("port", port);

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1/users",userRoutes);
app.get('/', (req, res) => {
  res.send('Hello World!')
})

io.on('connection', (socket) => {
  console.log('a user connected');
});


const start = async()=>{
  try {
    await mongoose.connect(process.env.MONGO_URI ?? 'mongodb+srv://vineetgaikwad5757_db_user:ayrpXnVuvSRlgWqH@cluster0.n26ht7b.mongodb.net/?appName=Cluster0');
    console.log("connection successful");
    httpServer.listen(port, () => {
      console.log(`app listening on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

start();

