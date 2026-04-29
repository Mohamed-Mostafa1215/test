import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// Mock values for internal fallbacks if integration fails
const MOCK_RATES = {
  gold_24k: 3200,
  silver_999: 40,
  usd_to_egp: 48,
  eur_to_egp: 52,
  sar_to_egp: 12.8
};

router.get('/market-rates', async (req, res) => {
  try {
    // In a real scenario, we would call a 3rd party API here
    // Example: https://api.gold-api.com/price/XAU (Gold)
    
    // For now, we return real-time simulation or mock for the B2B dashboard
    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      base: 'EGP',
      rates: {
        USD: MOCK_RATES.usd_to_egp,
        EUR: MOCK_RATES.eur_to_egp,
        SAR: MOCK_RATES.sar_to_egp,
        GOLD_24K: MOCK_RATES.gold_24k,
        SILVER_999: MOCK_RATES.silver_999
      }
    });
  } catch (error) {
    console.error('Error fetching market rates:', error);
    res.status(500).json({ error: 'Failed to fetch market rates' });
  }
});

export default router;
