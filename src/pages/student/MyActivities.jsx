// src/pages/student/MyActivities.jsx
import React from 'react';
import { STUDENT_PROFILE } from '../../data/mockdata';

export default function MyActivities() {
  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>My Activities & House Points</h1>
      <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
        <p style={{ marginBottom: '12px' }}>Total House Points Earned: <strong>{STUDENT_PROFILE.stats.housePoints} pts</strong></p>
        <div style={{ padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
          <strong>Astronomy Workshop</strong> — Participated (+30 pts)
        </div>
        <div style={{ padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
          <strong>Coding Club Hackathon</strong> — Finalist (+50 pts)
        </div>
        <div style={{ padding: '12px 0' }}>
          <strong>House Sports Meet</strong> — Volunteer (+40 pts)
        </div>
      </div>
    </div>
  );
}