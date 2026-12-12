import React from 'react';

export default function StatCard({ icon, label, value }) {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-md)',
      padding: '18px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div style={{
        width: '46px',
        height: '46px',
        borderRadius: '10px',
        backgroundColor: 'var(--gold-light)',
        color: 'var(--maroon-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '500' }}>{label}</div>
        <div style={{ fontSize: '1.55rem', fontWeight: '800', color: 'var(--text-dark)', lineHeight: 1.2 }}>{value}</div>
      </div>
    </div>
  );
}