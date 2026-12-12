// src/pages/admin/ManageClubs.jsx
import React from 'react';
import { CLUBS_DATA } from '../../data/mockdata';

export default function ManageClubs() {
  return (
    <div>
      <div className="section-header">
        <h1 style={{ fontSize: '1.6rem', fontWeight: '800' }}>Manage Clubs</h1>
        <button className="btn-maroon">+ Add Club</button>
      </div>
      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: 'var(--bg-surface)' }}>
            <tr>
              <th style={{ padding: '14px' }}>Club Name</th>
              <th style={{ padding: '14px' }}>Category</th>
              <th style={{ padding: '14px' }}>Members</th>
              <th style={{ padding: '14px' }}>Faculty Mentor</th>
            </tr>
          </thead>
          <tbody>
            {CLUBS_DATA.map((c) => (
              <tr key={c.id} style={{ borderTop: '1px solid var(--border-light)' }}>
                <td style={{ padding: '14px', fontWeight: '600' }}>{c.name}</td>
                <td style={{ padding: '14px' }}>{c.category}</td>
                <td style={{ padding: '14px' }}>{c.members}</td>
                <td style={{ padding: '14px' }}>{c.facultyMentor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}