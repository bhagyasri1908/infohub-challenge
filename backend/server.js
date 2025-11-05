import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import weatherRoutes from './routes/weatherRoutes.js';
import currencyRoutes from './routes/currencyRoutes.js';
import quoteRoutes from './routes/quoteRoutes.js';

import errorHandler from './middleware/errorHandler.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  optionsSuccessStatus: 200,
}));

app.use(express.json());

app.use('/api/weather', weatherRoutes);
app.use('/api/currency', currencyRoutes);
app.use('/api/quote', quoteRoutes);

app.get('/', (req, res) => {
  res.send('ByteXL InfoHub Backend is running...');
});

// Place error-handling middleware last, after routes
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
