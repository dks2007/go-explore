import createHttpError from 'http-errors';

export const getCurrentUser = async (req, res, next) => {
    try {
        if (!req.user) {
            throw createHttpError(401, 'Unauthorized');
        }

        const { _id, username, email } = req.user;
        res.status(200).json({ _id, username: username ?? null, email });
    } catch (err) {
        next(err);
    }
};