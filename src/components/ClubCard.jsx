import React from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';

export default function ClubCard({ club }) {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)',
      textAlign: 'center',
      paddingBottom: '16px',
    }}>
      <img
        src={club.banner}
        alt={club.name}
        style={{ width: '100%', height: '125px', objectFit: 'cover' }}
      />
      <div style={{ padding: '14px 16px 0' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '2px' }}>{club.name}</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '10px' }}>{club.tagline}</p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          marginBottom: '14px',
        }}>
          <Users size={14} color="var(--maroon-primary)" />
          <span>{club.members} members</span>
        </div>
        <div>
          <Link
            to={`/clubs/${club.id}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              width: '100%',
              padding: '8px 12px',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--maroon-primary)',
              borderRadius: 'var(--radius-sm)',
              fontWeight: '600',
              fontSize: '0.85rem',
            }}
          >
            View Club <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}