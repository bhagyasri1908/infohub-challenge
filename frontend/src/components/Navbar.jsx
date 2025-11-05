import { Link } from 'react-router-dom';
import './Navbar.css';
import React from 'react';


export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Weather</Link>
      <Link to="/convert">Currency</Link>
      <Link to="/quotes">Quotes</Link>
    </nav>
  );
}
