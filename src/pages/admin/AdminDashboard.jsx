import React from 'react';
import { Users, Calendar, UserCheck, Award } from 'lucide-react';
import { ADMIN_STATS } from '../../data/mockdata';
import StatCard from '../../components/StatCard';

export default function AdminDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: '1.65rem', fontWeight: '800', marginBottom: '24px' }}>Admin Dashboard</h1>

      <div className="grid-4" style={{ marginBottom: '28px' }}>
        <StatCard icon={<Users size={22} />} label="Total Students" value={ADMIN_STATS.totalStudents} />
        <StatCard icon={<Calendar size={22} />} label="Total Events" value={ADMIN_STATS.totalEvents} />
        <StatCard icon={<UserCheck size={22} />} label="Total Participants" value={ADMIN_STATS.totalParticipants} />
        <StatCard icon={<Award size={22} />} label="Active Clubs" value={ADMIN_STATS.activeClubs} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '24px' }}>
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

        {/* Participation by House */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '20px' }}>Participation by House</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {ADMIN_STATS.houseParticipation.map((item) => (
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
      </div>
    </div>
  );
}