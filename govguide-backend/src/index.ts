import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import schemeRoutes from './routes/schemeRoutes';
import { seedSchemesIfNeeded } from './data/seedSchemes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/schemesetu';

mongoose.set('bufferCommands', false);

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/schemes', schemeRoutes);

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'API is running',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'offline',
  });
});

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedSchemesIfNeeded();
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    console.log('Continuing with in-memory demo data.');
  });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
