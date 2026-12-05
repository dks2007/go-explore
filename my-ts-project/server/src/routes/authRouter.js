import {Router} from 'express';
import {registerUser,loginUser, logOut} from '../controllers/authControllers.js'
import {registerUserSchem, loginUserSchema} from '../validation/authValidation.js'
import { celebrate } from 'celebrate';
import {authenticate} from '../middleware/authenticate.js'
import { getCurrentUser } from '../controllers/userControllers.js';


const router = Router();

router.post('/register', celebrate(registerUserSchem), registerUser);
router.post('/login' , celebrate(loginUserSchema),loginUser )
router.post('/logout', logOut)
router.get('/me', authenticate, getCurrentUser)
// router.get('/', getAllUsers);
// router.get('/:id', getUserById);
// router.put('/:id', updateUser);
// router.delete('/:id', deleteUser);

export default router;