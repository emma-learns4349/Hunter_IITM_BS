import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { STUDENT_PROFILE } from '../../data/mockdata';

export default function Profile() {
  const [tab, setTab] = useState('Overview');

  return (
    <div>
      <div className="section-header">
        <h1 style={{ fontSize: '1.6rem', fontWeight: '800' }}>My Profile</h1>
        <button className="btn-maroon">Edit Profile</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
            <img
              src={STUDENT_PROFILE.avatar}
              alt={STUDENT_PROFILE.name}
              style={{ width: '84px', height: '84px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--maroon-primary)' }}
            />
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '800' }}>{STUDENT_PROFILE.name}</h2>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Roll No. {STUDENT_PROFILE.rollNo}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--maroon-primary)', fontWeight: '600', fontSize: '0.88rem', marginTop: '4px' }}>
                <MapPin size={14} /> {STUDENT_PROFILE.house}
              </div>
            </div>
          </div>

          <div className="tab-bar">
            {['Overview', 'Achievements', 'Activity History'].map((t) => (
              <button key={t} className={`tab-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
            <p style={{ marginBottom: '8px' }}><strong>Programme:</strong> {STUDENT_PROFILE.programme}</p>
            <p><strong>Email:</strong> {STUDENT_PROFILE.email}</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '16px' }}>Quick Stats</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
            <span style={{ color: 'var(--text-muted)' }}>Events Registered</span>
            <strong>{STUDENT_PROFILE.stats.eventsRegistered}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
            <span style={{ color: 'var(--text-muted)' }}>Clubs Joined</span>
            <strong>{STUDENT_PROFILE.stats.clubsJoined}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
            <span style={{ color: 'var(--text-muted)' }}>House Points</span>
            <strong>{STUDENT_PROFILE.stats.housePoints}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}