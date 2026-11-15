import express from "express";
import cors from "cors";
import {checkMongoDB} from "./db/mongodb.js";
import authRouter from './routes/authRouter.js';
import { errors } from 'celebrate';

const app = express();

app.use(cors());
app.use(express.json());
app.use(authRouter)

app.get("/api/health" , async(req, res) => {
    try {
     await checkMongoDB();
        res.json({server: "ok", database: "ok"});
    } catch (error) {
        console.error("Health check failed:", error);
        res.status(503).json({server: "ok", database: "error"});
    }
});

app.use(errors());
export default app;