// src/services/aiRecommendationService.js
import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenAI } from '@google/genai';
import Rfp from '../models/Rfp.js';
import Proposal from '../models/Proposal.js';
import Vendor from '../models/Vendor.js';

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;
const MODEL_NAME = 'gemini-2.5-flash';

export async function getRecommendationForRfp(rfpId) {
  if (!ai) throw new Error('Gemini client not initialized');

  const rfp = await Rfp.findById(rfpId).lean();
  if (!rfp) throw new Error('RFP not found');

  const proposals = await Proposal.find({ rfpId }).lean();
  if (proposals.length === 0) {
    throw new Error('No proposals found for this RFP');
  }

  // attach vendor info
  const vendorIds = proposals.map(p => p.vendorId);
  const vendors = await Vendor.find({ _id: { $in: vendorIds } }).lean();
  const vendorMap = Object.fromEntries(vendors.map(v => [v._id.toString(), v]));

  const proposalsWithVendor = proposals.map(p => ({
    ...p,
    vendor: vendorMap[p.vendorId.toString()] || null
  }));

  const prompt = `
You are helping a procurement manager choose the best vendor.

RFP (JSON):
${JSON.stringify(rfp)}

Proposals (JSON array, each has vendor info):
${JSON.stringify(proposalsWithVendor)}

Consider at least:
- Total price (lower is better)
- DeliveryDays (faster is better)
- Warranty length/quality (better is better)
- Payment terms (more flexible is better)

Return STRICT JSON with this schema (no extra fields, no comments):

{
  "scores": [
    {
      "vendorId": string,
      "vendorName": string,
      "score": number,
      "notes": string
    }
  ],
  "recommendedVendorId": string,
  "summary": string,
  "reasoning": string
}

Rules:
- Score from 0 to 100.
- recommendedVendorId must be one of the vendorIds in the proposals.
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
    console.error('Failed to parse recommendation JSON:', err.message);
    throw new Error('AI returned invalid recommendation JSON');
  }

  return parsed;
}
