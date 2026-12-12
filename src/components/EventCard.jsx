import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

export default function EventCard({ event, showRegisterButton = true }) {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <img
        src={event.image}
        alt={event.title}
        style={{ width: '100%', height: '150px', objectFit: 'cover' }}
      />
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '8px' }}>{event.title}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
            <Calendar size={14} color="var(--maroon-primary)" />
            <span>{event.date}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <MapPin size={14} color="var(--maroon-primary)" />
            <span>{event.venue}</span>
          </div>
        </div>

        {showRegisterButton && (
          <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
            <Link to={`/events/${event.id}`} className="btn-maroon" style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
              Register <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}