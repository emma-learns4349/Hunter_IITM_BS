import React from 'react';
import { Link } from 'react-router-dom';

export default function HouseCard({ house }) {
  return (
    <Link
      to={`/houses/${house.id}`}
      style={{
        backgroundColor: '#F5EBDD',
        border: '1px solid var(--border-light)',
        borderRadius: 'var(--radius-md)',
        padding: '20px 16px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxShadow: 'var(--shadow-sm)',
        transition: 'transform 0.2s ease',
      }}
    >
      <div style={{
        width: '88px',
        height: '88px',
        borderRadius: '14px',
        backgroundColor: '#EAE0D2',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2.75rem',
        marginBottom: '12px',
      }}>
        {house.animal}
      </div>
      <div style={{ fontWeight: '700', fontSize: '1.05rem', color: 'var(--text-dark)' }}>
        {house.name}
      </div>
      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
        {house.points} pts
      </div>
    </Link>
  );
}