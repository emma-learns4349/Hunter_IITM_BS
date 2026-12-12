// src/pages/admin/Attendance.jsx
import React from 'react';

export default function Attendance() {
  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>Event Attendance</h1>
      <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
        Mark student check-ins to automatically credit House Points.
      </div>
    </div>
  );
}