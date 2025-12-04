
import * as proposalService from '../services/proposalService.js';

export async function createProposal(req, res, next) {
  try {
    const proposal = await proposalService.createProposal(req.body);
    res.status(201).json(proposal);
  } catch (err) {
    next(err);
  }
}
