import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import productRoutes from './routes/products';
import orderRoutes from './routes/orders';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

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

// Database connection
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bunyod-non')
  .then(() => {
    console.log('✅ MongoDB ga ulanildi');
    app.listen(PORT, () => {
      console.log(`🚀 Server ${PORT} portda ishlayapti`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB ulanish xatosi:', error);
    process.exit(1);
  });
