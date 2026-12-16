import React, { useState, useEffect } from 'react';
import EventCard from '../../components/EventCard';
import { API_BASE_URL } from '../../context/AuthContext';

const TIME_FILTERS = ['Upcoming', 'Today', 'This Week', 'Past Events'];

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('Upcoming');
  const [clubFilter, setClubFilter] = useState('All Clubs');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/events`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to load events');
        setEvents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const clubNames = ['All Clubs', ...new Set(events.map((ev) => ev.club))];
  const filtered = events.filter(
    (ev) => clubFilter === 'All Clubs' || ev.club === clubFilter
  );

  return (
    <div className="page-container">
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: '800' }}>Events</h1>
        <p style={{ color: 'var(--text-muted)' }}>Explore and register for upcoming events</p>
      </div>

      {/* Filter Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '24px',
      }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {TIME_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '0.85rem',
                backgroundColor: activeFilter === f ? 'var(--maroon-primary)' : '#FFFFFF',
                color: activeFilter === f ? '#FFFFFF' : 'var(--text-dark)',
                border: '1px solid var(--border-light)',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <select
          value={clubFilter}
          onChange={(e) => setClubFilter(e.target.value)}
          style={{
            padding: '8px 14px',
            borderRadius: '8px',
            border: '1px solid var(--border-light)',
            backgroundColor: '#FFFFFF',
            fontWeight: '500',
          }}
        >
          {clubNames.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading events...</p>
      ) : error ? (
        <p style={{ color: '#C62828' }}>{error}</p>
      ) : filtered.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No events found.</p>
      ) : (
        <div className="grid-3">
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}