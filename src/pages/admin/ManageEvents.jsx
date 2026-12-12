// src/pages/admin/ManageEvents.jsx
import React from 'react';
import { EVENTS_DATA } from '../../data/mockdata';

export default function ManageEvents() {
  return (
    <div>
      <div className="section-header">
        <h1 style={{ fontSize: '1.6rem', fontWeight: '800' }}>Manage Events</h1>
        <button className="btn-maroon">+ Create Event</button>
      </div>
      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: 'var(--bg-surface)' }}>
            <tr>
              <th style={{ padding: '14px' }}>Event</th>
              <th style={{ padding: '14px' }}>Club</th>
              <th style={{ padding: '14px' }}>Date</th>
              <th style={{ padding: '14px' }}>Registrations</th>
            </tr>
          </thead>
          <tbody>
            {EVENTS_DATA.map((e) => (
              <tr key={e.id} style={{ borderTop: '1px solid var(--border-light)' }}>
                <td style={{ padding: '14px', fontWeight: '600' }}>{e.title}</td>
                <td style={{ padding: '14px' }}>{e.club}</td>
                <td style={{ padding: '14px' }}>{e.date}</td>
                <td style={{ padding: '14px' }}>{e.registered} / {e.seats}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}