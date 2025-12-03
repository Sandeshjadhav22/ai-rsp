// src/services/aiRfpService.js
import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.warn('⚠️ GEMINI_API_KEY is not set. AI features will not work.');
}

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// you can also use: "gemini-2.0-flash" or "gemini-1.5-flash"
const MODEL_NAME = 'gemini-2.5-flash';

export async function generateRfpFromText(text) {
    if (!ai) {
        throw new Error('Gemini client not initialized. Set GEMINI_API_KEY.');
    }

    const prompt = `
You are an assistant that structures procurement RFPs (Requests for Proposal).

Input: A free-text description of what the buyer needs.

Output: STRICT JSON with this exact schema (no extra fields, no comments):

{
  "title": string,
  "description": string,
  "budget": number | null,
  "deliveryTimelineDays": number | null,
  "items": [
    { "name": string, "quantity": number, "specs": string | null }
  ],
  "paymentTerms": string | null,
  "warranty": string | null
}

Rules:
- If a field is not clearly specified, use null or an empty array for items.
- Ensure "items" is always an array (can be empty).
- Return ONLY valid JSON. Do not wrap it in backticks or text.

User text:
"""${text}"""
`;

    // 👇 with @google/genai you can just pass the prompt string
    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt
    });

    // 👇 THIS is the correct way to get text
    const raw = response.text; // no `.response`, no `.text()`
    // console.log('Gemini raw:', raw);

    let parsed;
    try {
        const jsonString = raw
            .replace(/```json/gi, '')
            .replace(/```/g, '')
            .trim();

        parsed = JSON.parse(jsonString);
    } catch (err) {
        console.error('❌ Failed to parse Gemini JSON:', err.message);
        throw new Error('AI returned invalid JSON');
    }

    if (!Array.isArray(parsed.items)) parsed.items = [];
    parsed.items = parsed.items.map(item => ({
        name: item.name ?? '',
        quantity: Number.isFinite(item.quantity) ? item.quantity : 1,
        specs: item.specs ?? null
    }));

    return {
        title: parsed.title ?? 'Untitled RFP',
        description: parsed.description ?? text,
        budget: typeof parsed.budget === 'number' ? parsed.budget : null,
        deliveryTimelineDays:
            typeof parsed.deliveryTimelineDays === 'number'
                ? parsed.deliveryTimelineDays
                : null,
        items: parsed.items,
        paymentTerms: parsed.paymentTerms ?? null,
        warranty: parsed.warranty ?? null
    };
}
