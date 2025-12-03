// src/models/Proposal.js
import mongoose from 'mongoose';

const { Schema, model, Types } = mongoose;

const proposalSchema = new Schema(
  {
    rfpId: { type: Types.ObjectId, ref: 'Rfp', required: true },
    vendorId: { type: Types.ObjectId, ref: 'Vendor', required: true },
    emailId: { type: String }, // optional: message-id from email
    totalPrice: { type: Number },
    currency: { type: String },
    deliveryDays: { type: Number },
    paymentTerms: { type: String },
    warranty: { type: String },
    rawEmailText: { type: String },
    parsedAt: { type: Date }
  },
  { timestamps: true }
);

const Proposal = model('Proposal', proposalSchema);

export default Proposal;
