// src/pages/admin/Reports.jsx
import React from 'react';

export default function Reports() {
  return (
    <div>
      <div className="section-header">
        <h1 style={{ fontSize: '1.6rem', fontWeight: '800' }}>Portal Reports</h1>
        <button className="btn-maroon">Export CSV</button>
      </div>
      <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
        Download monthly participation, club growth, and house leaderboard reports.
      </div>
    </div>
  );
}