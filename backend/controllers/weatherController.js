import axios from 'axios';
import mockData from '../utils/mockData.js';
import { fetchFromAPI } from '../utils/apiClient.js';

export const getWeather = async (req, res, next) => {
  const { city } = req.query;
  const useMock = process.env.USE_MOCK === 'true';

  if (!city) {
    return next(new Error('City parameter is required.'));
  }

  try {
    if (useMock) {
      const mockWeather = mockData.weather.find(
        (w) => w.city.toLowerCase() === city.toLowerCase()
      );
      return res.json(mockWeather || { message: 'Mock weather data not found.' });
    }

    const data = await fetchFromAPI(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
    );
    res.json({
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
    });
  } catch (err) {
    // Forward the error to centralized handler
    next(new Error(`Failed to fetch weather data: ${err.message}`));
  }
};
