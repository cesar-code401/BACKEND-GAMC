import jwt from 'jsonwebtoken';

export const generarJWT = (uid: number, role: string) => {
    return new Promise((resolve, reject) => {
        const payload = { uid, role };

        jwt.sign(payload, process.env.JWT_SECRET || 'secret', {
            expiresIn: '4h'
        }, (err, token) => {
            if (err) {
                console.log(err);
                reject('No se pudo generar el token');
            } else {
                resolve(token);
            }
        });
    });
};
