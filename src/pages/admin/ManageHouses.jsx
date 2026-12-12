// src/pages/admin/ManageHouses.jsx
import React from 'react';
import { HOUSES_DATA } from '../../data/mockdata';

export default function ManageHouses() {
  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>Manage Houses & Points</h1>
      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: 'var(--bg-surface)' }}>
            <tr>
              <th style={{ padding: '14px' }}>House</th>
              <th style={{ padding: '14px' }}>Members</th>
              <th style={{ padding: '14px' }}>Points</th>
            </tr>
          </thead>
          <tbody>
            {HOUSES_DATA.map((h) => (
              <tr key={h.id} style={{ borderTop: '1px solid var(--border-light)' }}>
                <td style={{ padding: '14px', fontWeight: '600' }}>{h.animal} {h.name}</td>
                <td style={{ padding: '14px' }}>{h.members}</td>
                <td style={{ padding: '14px', fontWeight: '700', color: 'var(--maroon-primary)' }}>{h.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}