import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import todoRoutes from "./routes/todoRoutes.js";
import e from "express";

//load environment variables\
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI;

//middlewares
app.use(cors());
app.use(express.json());

//Routes
app.use(cors());
app.get("/helo", (req, res)=>{res.send("hello")})
app.use('/todos', todoRoutes);

//DB connection
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB connected');
        app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
    })
    .catch(err => console.error('❌ MongoDB connection error:', err));