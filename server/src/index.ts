import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import pricesRouter from './routes/prices.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: '*' // In production, we should restrict this
}));
app.use(express.json());

// Routes
app.use('/api/v1', pricesRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Nisab BFF is operational' });
});

app.listen(PORT, () => {
  console.log(`Nisab BFF running on http://localhost:${PORT}`);
});
