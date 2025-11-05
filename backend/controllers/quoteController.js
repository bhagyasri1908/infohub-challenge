import mockData from '../utils/mockData.js';

export const getQuote = (req, res) => {
  const quotes = mockData.quotes;
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json(quotes[randomIndex]);
};
