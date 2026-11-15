import crypto from 'crypto'
import Session from '../models/session.js'
import { FIFTEEN_MINUTES, ONE_DAY } from "../constants/time.js"

export const createSession = async(userId) => {
    const accessToken = crypto.randomUUID();
    const refreshToken = crypto.randomUUID();

    return Session.create({
        userId,
        accessToken,
        refreshToken,
        accessTokenValidUntil: new Date(Date.now() + FIFTEEN_MINUTES),
        refreshTokenValidUntil: new Date(Date.now() + ONE_DAY)
    });
};

export const setSessionCookies = (res, session) => {
    const sameSite = process.env.COOKIE_SAME_SITE === 'none' ? 'none' : 'lax';
    const isProduction = process.env.NODE_ENV === 'production';
  
  const base = { httpOnly: true, secure: isProduction || sameSite === "none", sameSite, path: "/" };

  res.cookie("accessToken", session.accessToken, {
    ...base,
    maxAge: FIFTEEN_MINUTES,
  });
  res.cookie("refreshToken", session.refreshToken, {
    ...base,
    maxAge: ONE_DAY,
  });
  res.cookie("sessionId", session._id.toString(), { ...base, maxAge: ONE_DAY });
};