// src/services/aiProposalService.js
import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenAI } from '@google/genai';
import Rfp from '../models/Rfp.js';

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;
const MODEL_NAME = 'gemini-2.5-flash';

export async function parseProposalEmail({ emailText, rfpId }) {
    if (!ai) throw new Error('Gemini client not initialized');

    const rfp = await Rfp.findById(rfpId);
    if (!rfp) throw new Error('RFP not found for proposal parsing');

    const prompt = `
You extract structured proposal data from a vendor email.

RFP (for context, JSON):
${JSON.stringify(rfp.toObject())}

Vendor email (plain text):
"""${emailText}"""

Return STRICT JSON, nothing else, with this schema:

{
  "totalPrice": number | null,
  "currency": string | null,
  "deliveryDays": number | null,
  "paymentTerms": string | null,
  "warranty": string | null
}

Rules:
- If a value is not mentioned, use null.
- Do not add extra fields.
- Return ONLY raw JSON.
`;

    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt
    });

    const raw = response.text;

    let parsed;
    try {
        const jsonString = raw
            .replace(/```json/gi, '')
            .replace(/```/g, '')
            .trim();
        parsed = JSON.parse(jsonString);
    } catch (err) {
        console.error('Failed to parse proposal JSON:', err.message);
        throw new Error('AI returned invalid proposal JSON');
    }

    return {
        totalPrice:
            typeof parsed.totalPrice === 'number' ? parsed.totalPrice : null,
        currency: parsed.currency ?? null,
        deliveryDays:
            typeof parsed.deliveryDays === 'number' ? parsed.deliveryDays : null,
        paymentTerms: parsed.paymentTerms ?? null,
        warranty: parsed.warranty ?? null
    };
}
