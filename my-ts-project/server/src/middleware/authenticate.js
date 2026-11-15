import mongoose from "mongoose";
import createHttpError from "http-errors";
import {User} from '../models/userModel.js'
import Session from '../models/session.js'

export const authenticate = async(req,res,next) => {
    try {
        const {accessToken, sessionId} = req.cookies;

        if(!accessToken) throw createHttpError(401, "Missing access token");
        if(!sessionId) throw createHttpError(401, "Missing session id");
    
        if(!mongoose.isValidObjectId(sessionId)) throw createHttpError(401, "Session not found");

        const session = await Session.findOne({_id: sessionId, accessToken})
        if(!session) throw createHttpError(401, "Session not found");

        if(new Date() > session.accessTokenValidUntil) {
            throw createHttpError(401, "Access token is expired")
        }

        const user = await User.findById(session.userId)
        if(!user) throw createHttpError(401)

        req.user = user;
        next();
    } catch(err) {
        next(err);
    }


}