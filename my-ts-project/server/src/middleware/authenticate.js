import mongoose from "mongoose";
import createHttpError from "http-errors";
import  Session  from "../models/session.js";
import User from '../models/userModel.js'

export const authenticate = async(req,res,next) => {
    try {
        const {accessToken, sesionId} = req.cookies;

        if(!accessToken) throw createHttpError(401, "Missing access token");
        if(!sesionId) throw createHttpError(401, "Missing access id");
    
        if(!mongoose.isValidObjectId(sesionId)) throw createHttpError(401, "Session not found");

        const session = await User.findOne({_id: sesionId, accessToken})
        if(!session) throw createHttpError(401, "Session not found");

        if(new Date() > session.accessTokenValidUntil) {
            throw createHttpError(401, "Access token is expired")
        }

        const user = await User.findById(session.userId)
        if(!user) throw createHttpError(401)

        res.user = user;
        next();
    } catch(err) {
        next(err);
    }


}