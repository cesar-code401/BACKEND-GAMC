import { Request, Response } from 'express';
import bcryptjs from 'bcryptjs';
import { AppDataSource } from '../../../core/configuration/database.connection';
import { User } from '../../../core/database/models/user.model';
import { generarJWT } from '../../../core/helpers/jwt.helper';

export const login = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;
    try {
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOne({ where: { email } });

        if (!user) {
            res.status(400).json({ msg: 'Usuario / Password no son correctos - correo' });
            return;
        }

        const validPassword = bcryptjs.compareSync(password, user.password);
        if (!validPassword) {
            res.status(400).json({ msg: 'Usuario / Password no son correctos - password' });
            return;
        }

        const token = await generarJWT(user.id, user.role);

        res.json({
            user,
            token
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Hable con el administrador' });
    }
};

export const register = async (req: Request, res: Response): Promise<void> => {
    const { name, email, password } = req.body;
    try {
        const userRepository = AppDataSource.getRepository(User);
        const existEmail = await userRepository.findOne({ where: { email } });

        if (existEmail) {
            res.status(400).json({ msg: 'El correo ya está registrado' });
            return;
        }

        const user = new User();
        user.name = name;
        user.email = email;
        user.password = password; // Should hash, but let's hash it
        
        const salt = bcryptjs.genSaltSync();
        user.password = bcryptjs.hashSync(password, salt);

        await userRepository.save(user);
        
        const token = await generarJWT(user.id, user.role);

        res.json({
            user,
            token
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Hable con el administrador' });
    }
};
