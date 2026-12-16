import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Activity, Trophy, ChevronRight } from 'lucide-react';
import { STUDENT_PROFILE } from '../../data/mockdata';
import StatCard from '../../components/StatCard';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';
import { FEATURES } from '../../config/features';

export default function StudentDashboard() {
  const { user, token } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/student/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        if (res.ok) setData(json);
      } catch (err) {
        console.error('Failed to load student dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchDashboard();
  }, [token]);

  const displayName = data?.profile?.name || user?.name || 'Student';
  const house = data?.profile?.house || user?.house || 'Sundarbans';
  const stats = data?.stats || { eventsRegistered: 0, clubsJoined: 0, activitiesParticipated: 0, housePoints: 0 };
  const upcomingEvents = data?.upcomingEvents || [];
  const registeredEvents = data?.registeredEvents || [];

  return (
    <div>
      {/* Greeting Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <div style={{ fontSize: '0.92rem', color: 'var(--text-muted)', fontWeight: '500' }}>
            Good Morning, {displayName.split(' ')[0]}! 👋
          </div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: '800', color: 'var(--maroon-primary)' }}>
            Welcome to HUNTER
          </h1>
        </div>

        {/* 1. My House badge — hidden when FEATURES.HOUSES is false */}
        {FEATURES.HOUSES && (
          <Link
            to={`/houses/${house.toLowerCase()}`}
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
        )}
      </div>

      {/* 2. KPI Stat Cards — switches from grid-4 to grid-3 when Houses is disabled */}
      <div className={FEATURES.HOUSES ? 'grid-4' : 'grid-3'} style={{ marginBottom: '28px' }}>
        <StatCard icon={<Calendar size={22} />} label="Events Registered" value={loading ? '...' : stats.eventsRegistered} />
        <StatCard icon={<Users size={22} />} label="Clubs Joined" value={loading ? '...' : stats.clubsJoined} />
        <StatCard icon={<Activity size={22} />} label="Activities Participated" value={loading ? '...' : stats.activitiesParticipated} />

        {/* 3. House Points card — hidden when FEATURES.HOUSES is false */}
        {FEATURES.HOUSES && (
          <StatCard icon={<Trophy size={22} />} label="House Points" value={loading ? '...' : stats.housePoints} />
        )}
      </div>

      {/* Bottom 3 Columns: Upcoming Events | My Activity Overview Chart | Recent Registrations */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.2fr 1fr', gap: '20px' }}>
        {/* Upcoming Events */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <div className="section-header" style={{ marginBottom: '14px' }}>
            <h3 style={{ fontWeight: '700', fontSize: '1rem' }}>Upcoming Events</h3>
            <Link to="/events" className="view-all-link" style={{ fontSize: '0.8rem' }}>View All →</Link>
          </div>
          {upcomingEvents.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No upcoming events.</p>
          ) : (
            upcomingEvents.slice(0, 2).map((ev) => (
              <Link
                key={ev.id}
                to={`/events/${ev.id}`}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}
              >
                <img src={ev.image} alt={ev.title} style={{ width: '44px', height: '44px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', fontSize: '0.88rem', color: 'var(--text-dark)' }}>{ev.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ev.date}</div>
                </div>
                <ChevronRight size={16} color="var(--text-muted)" />
              </Link>
            ))
          )}
        </div>

        {/* My Activity Overview Bar Chart */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '18px' }}>My Activity Overview</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '150px', paddingTop: '10px' }}>
            {STUDENT_PROFILE.monthlyActivity.map((item) => (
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

        {/* Recent Registrations */}
        <div style={{ backgroundColor: '#FFFFFF', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '14px' }}>My Registrations</h3>
          {registeredEvents.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              You haven&apos;t registered for any events yet.
            </p>
          ) : (
            registeredEvents.slice(0, 3).map((ev) => (
              <div key={ev.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                <div style={{ fontWeight: '600', fontSize: '0.85rem' }}>Registered: {ev.title}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{ev.date}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}