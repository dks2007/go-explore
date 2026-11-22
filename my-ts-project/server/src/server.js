import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectToMongoDB } from './db/mongodb.js';
import app from './app.js';
import { connectToMongoDB } from './db/mongodb.js';

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

async function startServer() {
    try {
        await connectToMongoDB();

        app.listen(POST, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to connect to MongoDB. Server will not start.", error);
        process.exit(1);
    }
}

startServer();