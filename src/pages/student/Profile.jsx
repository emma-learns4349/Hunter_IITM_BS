import React, { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';
import { FEATURES } from '../../config/features';

export default function Profile() {
  const { user, token } = useAuth();
  const [tab, setTab] = useState('Overview');
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/student/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setDashboard(data);
      } catch (err) {
        console.error(err);
      }
    };
    if (token) fetchProfile();
  }, [token]);

  const profile = dashboard?.profile || user || {};
  const stats = dashboard?.stats || { eventsRegistered: 0, clubsJoined: 0, housePoints: 0 };

  return (
    <div>
      <div className="section-header">
        <h1 style={{ fontSize: '1.6rem', fontWeight: '800' }}>My Profile</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
            <img
              src={profile.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
              alt={profile.name}
              style={{ width: '84px', height: '84px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--maroon-primary)' }}
            />
            <div>
              <h2 style={{ fontSize: '1.35rem', fontWeight: '800' }}>{profile.name}</h2>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Roll No. {profile.rollNo}</div>

              {/* Hidden when FEATURES.HOUSES is false */}
              {FEATURES.HOUSES && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--maroon-primary)', fontWeight: '600', fontSize: '0.88rem', marginTop: '4px' }}>
                  <MapPin size={14} /> {profile.house}
                </div>
              )}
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
            <p style={{ marginBottom: '8px' }}><strong>Programme:</strong> {profile.programme}</p>
            <p><strong>Email:</strong> {profile.email}</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '16px' }}>Quick Stats</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
            <span style={{ color: 'var(--text-muted)' }}>Events Registered</span>
            <strong>{stats.eventsRegistered}</strong>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: FEATURES.HOUSES ? '1px solid var(--border-light)' : 'none',
            }}
          >
            <span style={{ color: 'var(--text-muted)' }}>Clubs Joined</span>
            <strong>{stats.clubsJoined}</strong>
          </div>

          {/* Hidden when FEATURES.HOUSES is false */}
          {FEATURES.HOUSES && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
              <span style={{ color: 'var(--text-muted)' }}>House Points</span>
              <strong>{stats.housePoints}</strong>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}