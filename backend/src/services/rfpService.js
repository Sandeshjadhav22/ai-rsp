// src/services/rfpService.js
import Rfp from '../models/Rfp.js';
import Proposal from '../models/Proposal.js';
import Vendor from '../models/Vendor.js';
import { sendEmail } from './emailService.js';
import { generateRfpFromText } from './aiRfpService.js';
import { getRecommendationForRfp as getAiRecommendation } from './aiRecommendationService.js';
import { HttpError } from '../utils/HttpError.js';

export async function createRfpFromText(text) {
  if (!text || typeof text !== 'string') {
    throw new HttpError('text is required', 400);
  }

  const structured = await generateRfpFromText(text);

  const rfp = await Rfp.create({
    ...structured,
    description: structured.description || text,
  });

  return rfp;
}

export async function sendRfpEmails(rfpId, vendorIds) {
  if (!Array.isArray(vendorIds) || vendorIds.length === 0) {
    throw new HttpError('vendorIds must be a non-empty array', 400);
  }

  const rfp = await Rfp.findById(rfpId);
  if (!rfp) {
    throw new HttpError('RFP not found', 404);
  }

  const vendors = await Vendor.find({ _id: { $in: vendorIds } });
  if (vendors.length === 0) {
    throw new HttpError('No vendors found for provided IDs', 400);
  }

  const subjectBase = `RFP #${rfp._id.toString()} – ${rfp.title}`;

  const itemsText =
    (rfp.items || [])
      .map(
        (i) => `- ${i.quantity} x ${i.name}${i.specs ? ` (${i.specs})` : ''}`,
      )
      .join('\n') || 'No specific items listed.';

  const sendPromises = vendors.map((vendor) => {
    const textBody = `
Hi ${vendor.name},

We are requesting a proposal for the following RFP:

Title: ${rfp.title}
Budget: ${rfp.budget ?? 'Not specified'}
Delivery timeline: ${rfp.deliveryTimelineDays ?? 'Not specified'} days

Items:
${itemsText}

Payment terms: ${rfp.paymentTerms ?? 'Not specified'}
Warranty: ${rfp.warranty ?? 'Not specified'}

Please reply to this email with:
- Total price
- Currency
- Delivery days
- Payment terms
- Warranty details

When you reply, please keep the subject line so our system can match your proposal.

Thanks,
Procurement Team
`;

    return sendEmail({
      to: vendor.email,
      subject: subjectBase,
      text: textBody,
    });
  });

  await Promise.all(sendPromises);

  return {
    message: 'RFP emails sent successfully',
    sentTo: vendors.map((v) => ({ id: v._id, email: v.email })),
  };
}

export async function getRecommendationForRfp(id) {

  return getAiRecommendation(id);
}

export async function getAllRfps() {
  return Rfp.find().sort({ createdAt: -1 });
}

export async function getRfpWithProposals(id) {
  const rfp = await Rfp.findById(id);
  if (!rfp) throw new HttpError('RFP not found', 404);

  const proposals = await Proposal.find({ rfpId: id }).populate('vendorId');

  return { rfp, proposals };
}

export async function createRfp(payload) {
  try {
    return await Rfp.create(payload);
  } catch (err) {
   
    throw new HttpError('Failed to create RFP', 400);
  }
}
