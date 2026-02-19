import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

const router = express.Router();

router.get('/send',(req,res)=>{
    res.send("You are in Send Message Route");
})

export default router;