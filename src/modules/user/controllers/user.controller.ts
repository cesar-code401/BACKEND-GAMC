import { Request, Response } from 'express';

export const getUsers = async (req: Request, res: Response) => {
    res.json({
        msg: 'getUsers - controller'
    });
};
