import React from 'react';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="#1E60E3"/>
            <text x="16" y="22" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">R</text>
          </svg>
          <span className="logo-text">Reelax</span>
        </div>
        <h1 className="page-title">Checkout</h1>
      </div>
    </header>
  );
}

export default Header;
