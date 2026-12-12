import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Activity, Trophy, ChevronRight } from 'lucide-react';
import { STUDENT_PROFILE, EVENTS_DATA } from '../../data/mockdata';
import StatCard from '../../components/StatCard';

export default function StudentDashboard() {
  const { name, house, stats, monthlyActivity } = STUDENT_PROFILE;

  return (
    <div>
      {/* Greeting Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <div style={{ fontSize: '0.92rem', color: 'var(--text-muted)', fontWeight: '500' }}>
            Good Morning, {name.split(' ')[0]}! 👋
          </div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: '800', color: 'var(--maroon-primary)' }}>
            Welcome to HUNTER
          </h1>
        </div>

        <Link
          to="/houses/sundarbans"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--border-light)',
            borderRadius: '10px',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <span style={{ fontSize: '1.4rem' }}>🐯</span>
          <div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>My House</div>
            <div style={{ fontWeight: '700', fontSize: '0.9rem' }}>{house}</div>
          </div>
          <ChevronRight size={16} />
        </Link>
      </div>

      {/* 4 KPI Stat Cards */}
      <div className="grid-4" style={{ marginBottom: '28px' }}>
        <StatCard icon={<Calendar size={22} />} label="Events Registered" value={stats.eventsRegistered} />
        <StatCard icon={<Users size={22} />} label="Clubs Joined" value={stats.clubsJoined} />
        <StatCard icon={<Activity size={22} />} label="Activities Participated" value={stats.activitiesParticipated} />
        <StatCard icon={<Trophy size={22} />} label="House Points" value={stats.housePoints} />
      </div>

      {/* Bottom 3 Columns: Upcoming Events | My Activity Overview Chart | Recent Notifications */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.2fr 1fr', gap: '20px' }}>
        {/* Upcoming Events */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <div className="section-header" style={{ marginBottom: '14px' }}>
            <h3 style={{ fontWeight: '700', fontSize: '1rem' }}>Upcoming Events</h3>
            <Link to="/events" className="view-all-link" style={{ fontSize: '0.8rem' }}>View All →</Link>
          </div>
          {EVENTS_DATA.slice(0, 2).map((ev) => (
            <div key={ev.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
              <img src={ev.image} alt={ev.title} style={{ width: '44px', height: '44px', borderRadius: '8px', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', fontSize: '0.88rem' }}>{ev.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ev.date}</div>
              </div>
              <ChevronRight size={16} color="var(--text-muted)" />
            </div>
          ))}
        </div>

        {/* My Activity Overview Bar Chart */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '18px' }}>My Activity Overview</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '150px', paddingTop: '10px' }}>
            {monthlyActivity.map((item) => (
              <div key={item.month} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '120px' }}>
                  <div style={{ width: '10px', height: `${item.events * 3}px`, backgroundColor: 'var(--maroon-primary)', borderRadius: '4px 4px 0 0' }} />
                  <div style={{ width: '10px', height: `${item.clubs * 3}px`, backgroundColor: 'var(--gold-accent)', borderRadius: '4px 4px 0 0' }} />
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Notifications */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '14px' }}>Recent Notifications</h3>
          <div style={{ padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
            <div style={{ fontWeight: '600', fontSize: '0.85rem' }}>Registration Confirmed</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>for Spring Fest • 2h ago</div>
          </div>
          <div style={{ padding: '10px 0' }}>
            <div style={{ fontWeight: '600', fontSize: '0.85rem' }}>New Event: Robotics</div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Workshop • 1d ago</div>
          </div>
        </div>
      </div>
    </div>
  );
}