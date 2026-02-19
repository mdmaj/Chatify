import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';


import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8080;


app.use("/api/auth",authRoutes);
app.use("/api/message",messageRoutes);

app.listen(process.env.PORT || 8080,()=>{
    console.log("Server is running on port", PORT);
})



