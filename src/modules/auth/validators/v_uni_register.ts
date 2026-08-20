import { check } from 'express-validator';
import { validarCampos } from '../../../core/middleware/validar-campos';

export const v_uni_register = [
    check('name', 'El nombre es obligatorio').not().isEmpty(),
    check('email', 'El correo es obligatorio y debe tener formato válido').isEmail(),
    check('password', 'La contraseña es obligatoria y debe tener más de 6 letras').isLength({ min: 6 }),
    validarCampos
];
