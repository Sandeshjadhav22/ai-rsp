// src/app.js
import express from 'express';
import cors from 'cors';

import healthRoutes from './routes/healthRoutes.js';
import rfpRoutes from './routes/rfpRoutes.js';
import vendorRoutes from './routes/vendorRoutes.js';
import proposalRoutes from './routes/proposalRoutes.js';
import emailRoutes from './routes/emailRoutes.js';

const app = express();
  
// Middlewares
app.use(cors());
app.use(express.json());
 
// Routes
app.use('/api/health', healthRoutes);
app.use('/api/rfps', rfpRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/proposals', proposalRoutes);
app.use('/api/emails', emailRoutes);

export default app;
