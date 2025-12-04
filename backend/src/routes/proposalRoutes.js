
import { Router } from 'express';
import * as proposalController from '../controllers/proposalController.js';

const router = Router();

router.post('/', proposalController.createProposal);

export default router;
