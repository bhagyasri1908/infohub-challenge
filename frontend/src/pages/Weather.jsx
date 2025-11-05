import { useState } from 'react';
import { fetchWeather } from '../api/api.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import './Weather.css';
import React from 'react';

export default function Weather() {
  const [city, setCity] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchWeather(city);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-page">
      <h2>Weather Information</h2>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
      />

      <button onClick={handleSearch}>Get Weather</button>

      {loading && <Loader />}
      {error && <div className="weather-error">{error}</div>}

      {data && (
        <div className="weather-result">
          <p>{data.city}</p>: <p>{data.temperature}°C — {data.description}</p>
        </div>
      )}
    </div>
  );
}
