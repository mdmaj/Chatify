import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

const router = express.Router();

router.get('/signup',(req,res)=>{
    res.send("You are in Signup Route");
})

router.get('/login',(req,res)=>{
    res.send("You are in Login Route");
})

router.get('/logout',(req,res)=>{
    res.send("You are in Logout Route");
})
export default router;