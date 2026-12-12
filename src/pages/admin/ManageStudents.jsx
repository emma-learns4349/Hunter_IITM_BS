// src/pages/admin/ManageStudents.jsx
import React from 'react';
import { STUDENT_PROFILE } from '../../data/mockdata';

export default function ManageStudents() {
  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>Manage Students</h1>
      <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
        <strong>{STUDENT_PROFILE.name}</strong> ({STUDENT_PROFILE.rollNo}) — {STUDENT_PROFILE.house} House
      </div>
    </div>
  );
}