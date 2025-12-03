// src/routes/proposalRoutes.js
import { Router } from 'express';
import Proposal from '../models/Proposal.js';

const router = Router();

// POST /api/proposals
router.post('/', async (req, res) => {
  try {
    const proposal = await Proposal.create(req.body);
    res.status(201).json(proposal);
  } catch (err) {
    console.error('Error creating proposal:', err);
    res.status(400).json({ message: 'Failed to create proposal', error: err.message });
  }
});

export default router;
