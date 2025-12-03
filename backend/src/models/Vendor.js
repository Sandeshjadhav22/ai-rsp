// src/models/Vendor.js
import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const vendorSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    notes: { type: String }
  },
  { timestamps: true }
);

const Vendor = model('Vendor', vendorSchema);

export default Vendor;
