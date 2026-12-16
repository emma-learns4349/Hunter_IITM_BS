import React, { useState, useEffect } from 'react';
import { Users, Calendar, UserCheck, Award } from 'lucide-react';
import { ADMIN_STATS } from '../../data/mockdata';
import StatCard from '../../components/StatCard';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';
import { FEATURES } from '../../config/features';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setStats(data);
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchStats();
  }, [token]);

  const houseData = stats?.houseParticipation?.length
    ? stats.houseParticipation
    : ADMIN_STATS.houseParticipation;

  return (
    <div>
      <h1 style={{ fontSize: '1.65rem', fontWeight: '800', marginBottom: '24px' }}>Admin Dashboard</h1>

      <div className="grid-4" style={{ marginBottom: '28px' }}>
        <StatCard icon={<Users size={22} />} label="Total Students" value={loading ? '...' : (stats?.totalStudents ?? 0)} />
        <StatCard icon={<Calendar size={22} />} label="Total Events" value={loading ? '...' : (stats?.totalEvents ?? 0)} />
        <StatCard icon={<UserCheck size={22} />} label="Total Participants" value={loading ? '...' : (stats?.totalParticipants ?? 0)} />
        <StatCard icon={<Award size={22} />} label="Active Clubs" value={loading ? '...' : (stats?.activeClubs ?? 0)} />
      </div>

      {/* Switches from 2-column grid to 1-column full width when FEATURES.HOUSES is false */}
      <div style={{ display: 'grid', gridTemplateColumns: FEATURES.HOUSES ? '1.4fr 1fr' : '1fr', gap: '24px' }}>
        {/* Events Conducted Monthly */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '20px' }}>Events Conducted Monthly</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '180px' }}>
            {ADMIN_STATS.monthlyEvents.map((m) => (
              <div key={m.month} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '28px',
                  height: `${m.count * 2.2}px`,
                  backgroundColor: 'var(--maroon-primary)',
                  borderRadius: '6px 6px 0 0',
                }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Participation by House — hidden when FEATURES.HOUSES is false */}
        {FEATURES.HOUSES && (
          <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
            <h3 style={{ fontWeight: '700', marginBottom: '20px' }}>Students by House</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {houseData.map((item) => (
                <div key={item.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '4px' }}>
                    <span style={{ fontWeight: '600' }}>{item.name}</span>
                    <strong>{item.percent}%</strong>
                  </div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-surface)', borderRadius: '999px' }}>
                    <div style={{ width: `${item.percent}%`, height: '100%', backgroundColor: item.color, borderRadius: '999px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}