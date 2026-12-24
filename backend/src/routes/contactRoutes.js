import { Router } from 'express';
import { submitContact } from '../controllers/contactController.js';
import { validateContactPayload } from '../middleware/validators.js';
import { writeLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/contact', writeLimiter, validateContactPayload, submitContact);

export default router;
