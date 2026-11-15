import 'dotenv/config';
import cookieParser from "cookie-parser";
import express from 'express';
import cors from 'cors';
import { checkMongoDB } from './db/mongodb.js';
import app from './app.js';
import { connectToMongoDB } from './db/mongodb.js';


const PORT = process.env.PORT || 3000;

app.use(cookieParser());
app.use(express.json());
app.use(cors());


async function startServer() {
    try {
        await connectToMongoDB();
    } catch (error) {
        console.error("Failed to connect to MongoDB. Server will not start.", error);
        process.exit(1);
    }
}

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

startServer();
