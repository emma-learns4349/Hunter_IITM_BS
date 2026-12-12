import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#FFFFFF',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-sm)',
      padding: '10px 14px',
      gap: '10px',
      boxShadow: 'var(--shadow-sm)',
    }}>
      <Search size={18} color="var(--text-muted)" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          border: 'none',
          outline: 'none',
          width: '100%',
          fontSize: '0.92rem',
          color: 'var(--text-dark)',
          background: 'transparent',
        }}
      />
    </div>
  );
}