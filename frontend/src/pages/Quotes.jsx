import { useState } from 'react';
import { fetchQuote } from '../api/api.js';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import './quotes.css';
import React from 'react';  

export default function Quotes() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFetch = async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchQuote();
      setQuote(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Motivational Quote</h2>
      <button onClick={handleFetch}>Get Quote</button>
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {quote && <p>{quote.text}</p>}
    </div>
  );
}
