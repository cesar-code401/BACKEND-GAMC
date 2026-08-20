import { Router } from 'express';
import { login, register } from '../controllers/auth.controller';
import { v_uni_login } from '../validators/v_uni_login';
import { v_uni_register } from '../validators/v_uni_register';

const router = Router();

router.post('/login', v_uni_login, login);
router.post('/register', v_uni_register, register);

export default router;
