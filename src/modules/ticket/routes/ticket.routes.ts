import { Router } from 'express';
import { buyTicket, payTicket, verifyPayment } from '../controllers/ticket.controller';

const router = Router();

router.post('/buy', buyTicket);
router.post('/pay', payTicket);
router.post('/verify', verifyPayment);

export default router;
