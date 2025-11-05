const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';


export async function fetchWeather(city) {
  const res = await fetch(`${API_BASE}/weather?city=${city}`);
  if (!res.ok) throw new Error('Failed to fetch weather');
  return res.json();
}

export async function fetchCurrency(amount, to) {
  const res = await fetch(`${API_BASE}/currency?amount=${amount}&to=${to}`);
  if (!res.ok) throw new Error('Failed to fetch currency data');
  return res.json();
}

export async function fetchQuote() {
  const res = await fetch(`${API_BASE}/quote`);
  if (!res.ok) throw new Error('Failed to fetch quote');
  return res.json();
}
