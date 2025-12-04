
import * as rfpService from '../services/rfpService.js';

export async function createRfpFromText(req, res, next) {
  try {
    const { text } = req.body;
    const rfp = await rfpService.createRfpFromText(text);
    res.status(201).json(rfp);
  } catch (err) {
    next(err);
  }
}

export async function sendRfpToVendors(req, res, next) {
  try {
    const { id } = req.params;
    const { vendorIds } = req.body;
    const result = await rfpService.sendRfpEmails(id, vendorIds);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getRecommendation(req, res, next) {
  try {
    const { id } = req.params;
    const recommendation = await rfpService.getRecommendationForRfp(id);
    res.json(recommendation);
  } catch (err) {
    next(err);
  }
}

export async function getRfps(req, res, next) {
  try {
    const rfps = await rfpService.getAllRfps();
    res.json(rfps);
  } catch (err) {
    next(err);
  }
}

export async function getRfpById(req, res, next) {
  try {
    const { id } = req.params;
    const result = await rfpService.getRfpWithProposals(id);
    res.json(result); 
  } catch (err) {
    next(err);
  }
}

export async function createRfp(req, res, next) {
  try {
    const rfp = await rfpService.createRfp(req.body);
    res.status(201).json(rfp);
  } catch (err) {
    next(err);
  }
}
