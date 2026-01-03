import { Router } from 'express';
import { chat } from '../controllers/ConsultantController';

const router = Router();

router.post('/chat', chat);

export default router;
