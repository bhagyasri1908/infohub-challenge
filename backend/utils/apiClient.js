export const fetchFromAPI = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API request failed: ${res.status}`);
  }
  return res.json();
};
