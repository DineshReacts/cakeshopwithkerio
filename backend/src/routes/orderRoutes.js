import { Router } from 'express';
import { createOrder, getOrder } from '../controllers/orderController.js';
import { validateOrderPayload } from '../middleware/validators.js';
import { writeLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/orders', writeLimiter, validateOrderPayload, createOrder);
router.get('/orders/:id', getOrder);

export default router;
