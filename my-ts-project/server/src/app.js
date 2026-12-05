import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import {checkMongoDB} from "./db/mongodb.js";
import authRouter from './routes/authRouter.js';
import { errors } from 'celebrate';

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(cors());

app.use( "/auth",authRouter)

app.get("/api/health" , async(req, res) => {
    try {
     await checkMongoDB();
        res.json({server: "ok", database: "ok"});
    } catch (error) {
        console.error("Health check failed:", error);
        res.status(503).json({server: "ok", database: "error"});
    }
});

app.use((req,res) => {
  res.status(404).json({ message: "Not Found" });
})

app.use(errors());

app.use((err, req, res, next) => {
  console.log(err.stack ?? err);
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Incorrect JSON' });
  }

  const code = err.status ?? err.statusCode;
  const status = Number.isInteger(code) && code >= 400 && code < 600
    ? code
    : 500;

  const message = status >= 500 ? 'Server error' : 'Request error';
  return res.status(status).json({ message });
});

export default app;