// src/models/Rfp.js
import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const itemSchema = new Schema(
  {
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    specs: { type: String }
  },
  { _id: false }
);

const rfpSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String }, // original free text / summary
    budget: { type: Number },
    deliveryTimelineDays: { type: Number },
    items: [itemSchema],
    paymentTerms: { type: String },
    warranty: { type: String }
  },
  { timestamps: true }
);

const Rfp = model('Rfp', rfpSchema);

export default Rfp;
