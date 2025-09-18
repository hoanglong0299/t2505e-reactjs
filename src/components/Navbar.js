import React from 'react';
import './Navbar.css'; 

const Navbar = () => {
  return (
    <nav className="navbar-container">
      <div className="navbar-left">
        <div className="navbar-logo">
          <span className="logo-icon">🔥</span>
          FPT Aptech
        </div>
        <ul className="navbar-links">
          <li><a href="/about">About Us</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/booking">Booking</a></li>
          <li><a href="/locations">Locations</a></li>
        </ul>
      </div>
      <div className="navbar-right">
        <button className="btn btn-signin">Sign In</button>
        <button className="btn btn-signup">Sign Up</button>
      </div>
    </nav>
  );
};

export default Navbar;