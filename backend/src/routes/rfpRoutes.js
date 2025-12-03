// src/routes/rfpRoutes.js
import Vendor from '../models/Vendor.js';
import { sendEmail } from '../services/emailService.js';
import { Router } from 'express';
import Rfp from '../models/Rfp.js';
import Proposal from '../models/Proposal.js';
import { generateRfpFromText } from '../services/aiRfpService.js';
import { getRecommendationForRfp } from '../services/aiRecommendationService.js';


const router = Router();

/**
 * POST /api/rfps/from-text
 * Body: { text: string }
 * Uses Gemini to generate structured RFP and saves it.
 */
router.post('/from-text', async (req, res) => {
    try {
        const { text } = req.body;
        if (!text || typeof text !== 'string') {
            return res.status(400).json({ message: 'text is required' });
        }

        const structured = await generateRfpFromText(text);

        const rfp = await Rfp.create({
            ...structured,
            description: structured.description || text
        });

        res.status(201).json(rfp);
    } catch (err) {
        console.error('Error in /rfps/from-text:', err);
        res.status(500).json({ message: 'Failed to generate RFP from text' });
    }
});

/**
 * POST /api/rfps/:id/send
 * Body: { vendorIds: string[] }
 * Sends RFP details via email to each vendor.
 */
router.post('/:id/send', async (req, res) => {
    try {
        const { id } = req.params;
        const { vendorIds } = req.body;

        if (!Array.isArray(vendorIds) || vendorIds.length === 0) {
            return res.status(400).json({ message: 'vendorIds must be a non-empty array' });
        }

        const rfp = await Rfp.findById(id);
        if (!rfp) {
            return res.status(404).json({ message: 'RFP not found' });
        }

        const vendors = await Vendor.find({ _id: { $in: vendorIds } });
        if (vendors.length === 0) {
            return res.status(400).json({ message: 'No vendors found for provided IDs' });
        }

        const subjectBase = `RFP #${rfp._id.toString()} – ${rfp.title}`;

        const itemsText =
            (rfp.items || [])
                .map(i => `- ${i.quantity} x ${i.name}${i.specs ? ` (${i.specs})` : ''}`)
                .join('\n') || 'No specific items listed.';

        const sendPromises = vendors.map(vendor => {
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
                text: textBody
            });
        });

        await Promise.all(sendPromises);

        res.json({
            message: 'RFP emails sent successfully',
            sentTo: vendors.map(v => ({ id: v._id, email: v.email }))
        });
    } catch (err) {
        console.error('Error sending RFP emails:', err);
        res.status(500).json({ message: 'Failed to send RFP emails' });
    }
});

/**
 * POST /api/rfps/:id/recommendation
 * Returns AI-based vendor recommendation for this RFP.
 */
router.post('/:id/recommendation', async (req, res) => {
    try {
        const { id } = req.params;
        const recommendation = await getRecommendationForRfp(id);
        res.json(recommendation);
    } catch (err) {
        console.error('Error in /rfps/:id/recommendation:', err);
        res.status(400).json({ message: err.message || 'Failed to get recommendation' });
    }
});


// --- existing routes below ---

// GET /api/rfps
router.get('/', async (req, res) => {
    try {
        const rfps = await Rfp.find().sort({ createdAt: -1 });
        res.json(rfps);
    } catch (err) {
        console.error('Error fetching RFPs:', err);
        res.status(500).json({ message: 'Failed to fetch RFPs' });
    }
});

// GET /api/rfps/:id
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const rfp = await Rfp.findById(id);
        if (!rfp) return res.status(404).json({ message: 'RFP not found' });

        const proposals = await Proposal.find({ rfpId: id }).populate('vendorId');

        res.json({ rfp, proposals });
    } catch (err) {
        console.error('Error fetching RFP:', err);
        res.status(500).json({ message: 'Failed to fetch RFP' });
    }
});

// POST /api/rfps
router.post('/', async (req, res) => {
    try {
        const rfp = await Rfp.create(req.body);
        res.status(201).json(rfp);
    } catch (err) {
        console.error('Error creating RFP:', err);
        res.status(400).json({ message: 'Failed to create RFP', error: err.message });
    }
});

export default router;
