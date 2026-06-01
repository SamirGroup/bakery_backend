import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import productRoutes from '../src/routes/products';
import orderRoutes from '../src/routes/orders';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Database connection (lazy connection for serverless)
let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;
  
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI environment variable is required');
    }
    
    await mongoose.connect(process.env.MONGODB_URI);
    isConnected = true;
    console.log('✅ MongoDB ga ulanildi');
  } catch (error) {
    console.error('❌ MongoDB ulanish xatosi:', error);
    throw error;
  }
};

// Connect on first request
connectDB();

export default app;

