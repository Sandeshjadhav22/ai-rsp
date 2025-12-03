// src/services/emailFetchService.js
import dotenv from 'dotenv';
dotenv.config();

import { ImapFlow } from 'imapflow';
import Proposal from '../models/Proposal.js';
import Vendor from '../models/Vendor.js';
import { parseProposalEmail } from './aiProposalService.js';

const user = process.env.GMAIL_USER;
const pass = process.env.GMAIL_APP_PASSWORD;

if (!user || !pass) {
  console.warn('⚠️ GMAIL_USER or GMAIL_APP_PASSWORD not set. IMAP will fail.');
}

// helper to extract RFP id from subject like "RFP #<id> – Title..."
function extractRfpIdFromSubject(subject) {
  if (!subject) return null;
  const match = subject.match(/RFP\s+#([a-f0-9]{24})/i); // 24-char Mongo ObjectId
  return match ? match[1] : null;
}

export async function fetchAndParseEmails() {
  if (!user || !pass) {
    throw new Error('Gmail credentials not configured for IMAP');
  }

  const client = new ImapFlow({
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: { user, pass }
  });

  const createdProposals = [];

  try {
    await client.connect();

    // select INBOX
    const lock = await client.getMailboxLock('INBOX');
    try {
      // search for unseen messages
      const unseen = await client.search({ seen: false });
      console.log('Unseen messages:', unseen.length);

      for (const seq of unseen) {
        const msg = await client.fetchOne(seq, {
          envelope: true,
          source: true,
          bodyParts: ['text']
        });

        const subject = msg.envelope.subject || '';
        const fromAddress = msg.envelope.from?.[0]?.address || '';
        const rfpId = extractRfpIdFromSubject(subject);

        console.log('Processing email:', { subject, fromAddress, rfpId });

        if (!rfpId) {
          // can't match – mark seen and skip
          await client.messageFlagsAdd(seq, ['\\Seen']);
          continue;
        }

        // find vendor by email
        const vendor = await Vendor.findOne({ email: fromAddress });
        if (!vendor) {
          console.warn('No vendor found for email:', fromAddress);
          await client.messageFlagsAdd(seq, ['\\Seen']);
          continue;
        }

        // get plain text body
        // simple approach: use msg.source and strip headers
        const rawSource = msg.source.toString();
        const body = rawSource.split('\r\n\r\n').slice(1).join('\r\n\r\n');

        // parse with AI
        const parsed = await parseProposalEmail({
          emailText: body,
          rfpId
        });

        const proposal = await Proposal.create({
          rfpId,
          vendorId: vendor._id,
          totalPrice: parsed.totalPrice,
          currency: parsed.currency,
          deliveryDays: parsed.deliveryDays,
          paymentTerms: parsed.paymentTerms,
          warranty: parsed.warranty,
          rawEmailText: body,
          parsedAt: new Date()
        });

        createdProposals.push(proposal);

        // mark this email as seen so we don't process again
        await client.messageFlagsAdd(seq, ['\\Seen']);
      }
    } finally {
      lock.release();
    }
  } finally {
    await client.logout();
  }

  return createdProposals;
}
