import { useState } from 'react';

export default function Navbar({ view, onNavigate }) {
  return (
    <nav className="navbar">
      <a className="navbar-brand" href="#" onClick={() => onNavigate('upload')}>
        <svg className="navbar-logo" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ff006e" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="44" fill="none" stroke="url(#logoGrad)" strokeWidth="3" />
          <text x="50" y="60" fontFamily="Inter, sans-serif" fontSize="34" fontWeight="800"
            fill="url(#logoGrad)" textAnchor="middle">Px</text>
        </svg>
        <div>
          <div className="navbar-title">PlagiarismX</div>
          <div className="navbar-subtitle">Advanced Detection Engine</div>
        </div>
      </a>
      <div className="navbar-nav">
        <button
          className={`nav-btn ${view === 'upload' ? 'active' : ''}`}
          onClick={() => onNavigate('upload')}
        >
          ⬆ Upload
        </button>
        <button
          className={`nav-btn ${view === 'dashboard' || view === 'viewer' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
          disabled={view === 'upload'}
        >
          📊 Results
        </button>
      </div>
    </nav>
  );
}
