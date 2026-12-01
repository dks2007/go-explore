import {Router} from 'express';
import {registerUser,loginUser, logOut, getCurentUser} from '../controllers/authControllers.js'
import {registerUserSchem, loginUserSchema} from '../validation/authValidation.js'
import { celebrate } from 'celebrate';
import {authenticate} from '../middleware/authenticate.js'


const router = Router();

router.post('/auth/register', celebrate(registerUserSchem), registerUser);
router.post('/auth/login' , celebrate(loginUserSchema),loginUser )
router.post('/auth/logout', logOut)
router.get('/auth/me', authenticate, getCurentUser)
// router.get('/', getAllUsers);
// router.get('/:id', getUserById);
// router.put('/:id', updateUser);
// router.delete('/:id', deleteUser);

export default router;