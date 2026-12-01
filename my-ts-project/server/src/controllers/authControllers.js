import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
import createHtppError from 'http-errors'
import {User} from '../models/userModel.js'
import Session from '../models/session.js'
import { createSession, setSessionCookies } from '../services/auth.js'

export const registerUser = async(req,res,next) => {
    try{
        const {email, password} = req.body;

        const existing = await User.findOne({email})
        if(existing) throw createHtppError(409, "email in use")

        const hashed = await bcrypt.hash(password, 10)
        const newUser  = await User.create({email, password:hashed})
        const newSession  = await createSession(newUser._id);
        setSessionCookies(res, newSession);

        res.status(201).json({_id: newUser._id, email: newUser.email});

    } catch(err) {
        if (err.code === 11000 && err.keyPattern?.email === 1) {
            return next(createHtppError(409, "Email already in use"));
        }
        next(err)
    }
}

export const loginUser = async(req,res,next) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({email})
        if(!user) throw createHtppError(401, "Invalid credentials")

        const isValidPassword  = await bcrypt.compare(password, user.password)
        if(!isValidPassword) throw createHtppError(401, "Invalid credentials")

        const newSession = await createSession(user._id)
        setSessionCookies(res, newSession)

        res.status(200).json({_id: user._id, email: user.email});

    } catch(err) {
        next(err);
    }
}

export const logOut = async(req,res,next) => {
    try {
        
        const sessionId = req.cookies?.sessionId;
        if(mongoose.isObjectIdOrHexString(sessionId)) {
            await Session.findByIdAndDelete(sessionId);
        }

        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");
        res.clearCookie("sessionId");

        res.status(204).end();

    } catch(err) {
        next(err)
    }
}

export const refreshSession = async(req,res,next) => {
    try {
        const {sessionId} = req.cookies;
        const session = req.session;

        await Session.findByIdAndDelete(sessionId);
        const newSession = await createSession(session.userId)
        setSessionCookies(res, newSession)

        res.status(200).json({message: "Session refreshed"});

    } catch(err) {
        next(err)
    }
}