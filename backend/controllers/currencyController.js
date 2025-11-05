import dotenv from 'dotenv';
import { fetchFromAPI } from '../utils/apiClient.js';
import mockData from '../utils/mockData.js';

dotenv.config();

export const convertCurrency = async (req, res) => {
  const { amount, to } = req.query;
  const useMock = process.env.USE_MOCK === 'true';
  const apiKey = process.env.EXCHANGE_RATE_API_KEY;

  if (!amount || !to) {
    return res.status(400).json({
      error: 'Please provide both amount and target currency (to).',
    });
  }

  try {
    // ✅ 1️⃣ Mock mode
    if (useMock) {
      const rate = mockData.currency[to.toUpperCase()];
      if (!rate) {
        return res.status(404).json({ error: 'Mock rate not found for this currency.' });
      }

      return res.json({
        from: 'INR',
        to: to.toUpperCase(),
        amount: Number(amount),
        rate,
        converted: Number(amount) * rate,
      });
    }

    // ✅ 2️⃣ Live API mode using exchangeratesapi.io
    const url = `http://api.exchangeratesapi.io/v1/latest?access_key=${apiKey}&base=EUR`;
    const data = await fetchFromAPI(url);

    if (!data || !data.rates) {
      return res.status(500).json({ error: 'Invalid response from exchange rate API' });
    }

    const eurToInr = data.rates['INR'];
    const eurToTarget = data.rates[to.toUpperCase()];

    if (!eurToInr || !eurToTarget) {
      return res.status(400).json({ error: 'Currency not supported by the API.' });
    }

    // ✅ Calculate INR → Target
    const inrToTarget = eurToTarget / eurToInr;
    const converted = Number(amount) * inrToTarget;

    res.json({
      from: 'INR',
      to: to.toUpperCase(),
      amount: Number(amount),
      rate: inrToTarget,
      converted,
    });
  } catch (err) {
    console.error('Currency conversion failed:', err.message);
    res.status(500).json({
      error: 'Failed to convert currency',
      details: err.message,
    });
  }
};
