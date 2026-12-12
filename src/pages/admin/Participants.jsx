// src/pages/admin/Participants.jsx
import React from 'react';

export default function Participants() {
  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>Event Participants</h1>
      <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
        Showing registered participants across active club & house events.
      </div>
    </div>
  );
}