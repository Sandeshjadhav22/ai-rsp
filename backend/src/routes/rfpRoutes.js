
import { Router } from 'express';
import * as rfpController from '../controllers/rfpController.js';

const router = Router();


router.post('/from-text', rfpController.createRfpFromText);

router.post('/:id/send', rfpController.sendRfpToVendors);

router.post('/:id/recommendation', rfpController.getRecommendation);

// list + CRUD
router.get('/', rfpController.getRfps);
router.get('/:id', rfpController.getRfpById);
router.post('/', rfpController.createRfp);

export default router;
