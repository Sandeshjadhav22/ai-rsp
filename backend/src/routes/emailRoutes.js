// src/routes/emailRoutes.js
import { Router } from 'express';
import { fetchAndParseEmails } from '../services/emailFetchService.js';

const router = Router();

/**
 * POST /api/emails/fetch-latest
 * Manually triggers fetching unread emails, parsing them,
 * and creating Proposal records.
 */
router.post('/fetch-latest', async (req, res) => {
  try {
    const proposals = await fetchAndParseEmails();
    res.json({
      message: 'Fetched and parsed emails',
      createdCount: proposals.length,
      proposals
    });
  } catch (err) {
    console.error('Error in /emails/fetch-latest:', err);
    res.status(500).json({ message: 'Failed to fetch emails' });
  }
});

export default router;
