// src/services/vendorService.js
import Vendor from '../models/Vendor.js';

class HttpError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
  }
}

export async function getAllVendors() {
  return Vendor.find().sort({ createdAt: -1 });
}

export async function createVendor(data) {
  try {
    return await Vendor.create(data);
  } catch (err) {
    throw new HttpError('Failed to create vendor', 400);
  }
}

export async function updateVendor(id, data) {
  try {
    const vendor = await Vendor.findByIdAndUpdate(id, data, { new: true });
    if (!vendor) throw new HttpError('Vendor not found', 404);
    return vendor;
  } catch (err) {
    if (err instanceof HttpError) throw err;
    throw new HttpError('Failed to update vendor', 400);
  }
}

export async function deleteVendor(id) {
  const vendor = await Vendor.findByIdAndDelete(id);
  if (!vendor) {
    throw new HttpError('Vendor not found', 404);
  }
}
