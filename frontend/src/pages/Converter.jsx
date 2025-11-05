import { useState } from "react";
import './Converter.css';
import React from "react"; 

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export default function Converter() {
  const [amount, setAmount] = useState("");
  const [to, setTo] = useState("USD");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleConvert = async () => {
    setError(null);
    setData(null);

    if (!amount || isNaN(amount)) {
      setError("Please enter a valid amount in INR.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/currency?amount=${amount}&to=${to}`);
      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "Conversion failed");
      setData(result);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="converter-container">
      <h2>💱 Currency Converter</h2>

      <div className="converter-form">
        <input
          type="number"
          placeholder="Enter amount in INR"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={to} onChange={(e) => setTo(e.target.value)}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>

        <button onClick={handleConvert}>Convert</button>
      </div>

      {error && <div className="error">{error}</div>}

      {data && (
        <div className="result">
          <strong>{Number(data.amount).toFixed(2)} INR</strong> ={" "}
          <strong>{Number(data.converted).toFixed(2)} {data.to}</strong>
          <p className="rate">1 INR = {data.rate.toFixed(4)} {data.to}</p>
        </div>
      )}
    </div>
  );
}
