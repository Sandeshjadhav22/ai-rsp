// src/routes/vendorRoutes.js
import { Router } from 'express';
import Vendor from '../models/Vendor.js';

const router = Router();

// GET /api/vendors
router.get('/', async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });
    res.json(vendors);
  } catch (err) {
    console.error('Error fetching vendors:', err);
    res.status(500).json({ message: 'Failed to fetch vendors' });
  }
});

// POST /api/vendors
router.post('/', async (req, res) => {
  try {
    const vendor = await Vendor.create(req.body);
    res.status(201).json(vendor);
  } catch (err) {
    console.error('Error creating vendor:', err);
    res.status(400).json({ message: 'Failed to create vendor', error: err.message });
  }
});

// PUT /api/vendors/:id
router.put('/:id', async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
    res.json(vendor);
  } catch (err) {
    console.error('Error updating vendor:', err);
    res.status(400).json({ message: 'Failed to update vendor', error: err.message });
  }
});

// DELETE /api/vendors/:id
router.delete('/:id', async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    if (!vendor) return res.status(404).json({ message: 'Vendor not found' });
    res.json({ message: 'Vendor deleted' });
  } catch (err) {
    console.error('Error deleting vendor:', err);
    res.status(500).json({ message: 'Failed to delete vendor' });
  }
});

export default router;
