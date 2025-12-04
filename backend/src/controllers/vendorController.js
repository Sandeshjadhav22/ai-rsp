
import * as vendorService from '../services/vendorService.js';

export async function getVendors(req, res, next) {
  try {
    const vendors = await vendorService.getAllVendors();
    res.json(vendors);
  } catch (err) {
    next(err);
  }
}

export async function createVendor(req, res, next) {
  try {
    const vendor = await vendorService.createVendor(req.body);
    res.status(201).json(vendor);
  } catch (err) {
    next(err);
  }
}

export async function updateVendor(req, res, next) {
  try {
    const vendor = await vendorService.updateVendor(req.params.id, req.body);
    res.json(vendor);
  } catch (err) {
    next(err);
  }
}

export async function deleteVendor(req, res, next) {
  try {
    await vendorService.deleteVendor(req.params.id);
    res.json({ message: 'Vendor deleted' });
  } catch (err) {
    next(err);
  }
}
