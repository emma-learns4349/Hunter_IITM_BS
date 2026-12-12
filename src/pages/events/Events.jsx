import React, { useState } from 'react';
import { EVENTS_DATA } from '../../data/mockdata';
import EventCard from '../../components/EventCard';

const TIME_FILTERS = ['Upcoming', 'Today', 'This Week', 'Past Events'];

export default function Events() {
  const [activeFilter, setActiveFilter] = useState('Upcoming');
  const [clubFilter, setClubFilter] = useState('All Clubs');

  const filtered = EVENTS_DATA.filter(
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
          <option value="All Clubs">All Clubs</option>
          <option value="Astronomy Club">Astronomy Club</option>
          <option value="Robotics Club">Robotics Club</option>
          <option value="Music Club">Music Club</option>
          <option value="Sports Club">Sports Club</option>
        </select>
      </div>

      <div className="grid-3">
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}