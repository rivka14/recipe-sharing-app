import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { requireAuth } from '../middleware/auth';
import { chat } from '../controllers/aiController';

const router = Router();

const aiLimiter = rateLimit({ windowMs: 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false });

router.post('/chat', requireAuth, aiLimiter, chat);

export default router;
