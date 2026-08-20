import { Router } from 'express';
import { getEvents, createEvent, approveEvent } from '../controllers/event.controller';

const router = Router();

router.get('/', getEvents);
router.post('/', createEvent);
router.put('/:id/approve', approveEvent);

export default router;
