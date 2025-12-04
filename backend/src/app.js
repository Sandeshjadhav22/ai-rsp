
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

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || 'Internal server error',
  });
});

export default app;
