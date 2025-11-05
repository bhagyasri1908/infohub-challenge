import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Weather from './pages/Weather.jsx';
import Converter from './pages/Converter.jsx';
import Quotes from './pages/Quotes.jsx';
import React from 'react';


export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Weather />} />
        <Route path="/convert" element={<Converter />} />
        <Route path="/quotes" element={<Quotes />} />
      </Routes>
    </Router>
  );
}
