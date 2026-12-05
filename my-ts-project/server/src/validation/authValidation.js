import {Joi, Segments} from 'celebrate'

export const registerUserSchem = {
    [Segments.BODY]: Joi.object({
        username:Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(8).required(),
    }).required(),
};

export const loginUserSchema = {
    [Segments.BODY]: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    }).required() 
}