import React, { useState } from 'react';
import { Trophy } from 'lucide-react';
import { HOUSES_DATA } from '../../data/mockdata';
import HouseCard from '../../components/HouseCard';
import './Houses.css';

export default function Houses() {
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const sortedHouses = [...HOUSES_DATA].sort((a, b) => b.points - a.points);

  return (
    <div className="page-container">
      <div className="section-header">
        <div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: '800' }}>Houses of IITM BS</h1>
          <p style={{ color: 'var(--text-muted)' }}>One community. Twelve houses.</p>
        </div>
        <button className="btn-maroon" onClick={() => setShowLeaderboard(!showLeaderboard)}>
          <Trophy size={16} /> {showLeaderboard ? 'Show Grid View' : 'House Leaderboard →'}
        </button>
      </div>

      {!showLeaderboard ? (
        <div className="houses-grid">
          {HOUSES_DATA.map((house) => (
            <HouseCard key={house.id} house={house} />
          ))}
        </div>
      ) : (
        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
          {sortedHouses.map((h, index) => (
            <div
              key={h.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 24px',
                borderBottom: '1px solid var(--border-light)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontWeight: '800', width: '28px', color: 'var(--maroon-primary)' }}>#{index + 1}</span>
                <span style={{ fontSize: '1.6rem' }}>{h.animal}</span>
                <div>
                  <div style={{ fontWeight: '700' }}>{h.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{h.motto}</div>
                </div>
              </div>
              <div style={{ fontWeight: '800', fontSize: '1.1rem', color: 'var(--maroon-primary)' }}>
                {h.points} pts
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
