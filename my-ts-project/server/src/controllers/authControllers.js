import bcrypt from 'bcrypt'
import createHtppError from 'http-errors'
import {User} from '../models/userModel'
import  Session  from '../models/session'

export const regUser = async(req,res,next) => {
    try{
        const {email, password, name} = req.body;

        const existing = await User.findOne({email})
        if(existing) throw createHtppError(400, "email in use")

        const hashed = await bcrypt.hash(password, 10)
        const user = await User.create({email, password:hashed, name})
        const session = await createSession(user._id);
        setSessionCookies(res, session);

        res.status(200).json(user);

    } catch(err) {
        next(err)
    }
}

export const loginUser = async(req,res,next) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({email})
        if(!user) throw createHtppError(401, "Invalid credentials")

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch) throw createHtppError(401, "Invalid credentials")

        await Session.delateMany({userId: user._id})
        const session = await createSession(user._id)
        setSessionCookies(res, session)

        res.status(201).json(user)

    } catch(err) {
        next(err);
    }
}

export const logOut = async(req,res,next) => {
    try{
        const {sessionId} = req.cookies;
        if(sessionId) findByIdAndDelate(sessionId);

        res.clearCookie('sessionId');
        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');

        res.status(204).send();
    }catch(err) {
        next(err)
    }
}

export const refreshSession = async(req,res,next) => {
    try {
        const {sessionId} = req.cookies;
        const session = req.session;

        await Session.findByIdAndDelate(sessionId);
        const newSession = await createSession(session.userId)
        setSessionCookies(res, newSession)

        res.status(200).json({message: "Session refreshed"});

    } catch(err) {
        next(err)
    }
}