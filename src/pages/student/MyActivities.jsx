import React, { useState, useEffect } from 'react';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';
import { FEATURES } from '../../config/features';

export default function MyActivities() {
  const { token } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/student/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setDashboard(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchActivities();
  }, [token]);

  const events = dashboard?.registeredEvents || [];
  const points = dashboard?.stats?.housePoints || 0;

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>
        {FEATURES.HOUSES ? 'My Activities & House Points' : 'My Activities'}
      </h1>
      <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
        {FEATURES.HOUSES && (
          <p style={{ marginBottom: '12px' }}>Total House Points Earned: <strong>{points} pts</strong></p>
        )}
        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading activities...</p>
        ) : events.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>Register for events to track your participation history.</p>
        ) : (
          events.map((ev) => (
            <div key={ev.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border-light)' }}>
              <strong>{ev.title}</strong> ({ev.club}) — Registered {FEATURES.HOUSES && '(+30 pts)'}
            </div>
          ))
        )}
      </div>
    </div>
  );
}