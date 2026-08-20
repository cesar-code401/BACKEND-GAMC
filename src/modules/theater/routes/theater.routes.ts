import { Router } from 'express';
import { getTheaters, createTheater } from '../controllers/theater.controller';

const router = Router();

router.get('/', getTheaters);
router.post('/', createTheater);

export default router;
