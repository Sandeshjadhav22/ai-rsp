
import Proposal from '../models/Proposal.js';
import { HttpError } from '../utils/HttpError.js';

export async function createProposal(data) {
  try {
    return await Proposal.create(data);
  } catch (err) {
    throw new HttpError('Failed to create proposal', 400);
  }
}
