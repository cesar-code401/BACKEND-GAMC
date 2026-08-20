import { check } from 'express-validator';
import { validarCampos } from '../../../core/middleware/validar-campos';

export const v_uni_login = [
    check('email', 'El correo es obligatorio').isEmail(),
    check('password', 'La contraseña es obligatoria').not().isEmpty(),
    validarCampos
];
