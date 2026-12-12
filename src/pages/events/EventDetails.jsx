import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowLeft } from 'lucide-react';
import { EVENTS_DATA } from '../../data/mockdata';

export default function EventDetails() {
  const { id } = useParams();
  const event = EVENTS_DATA.find((e) => e.id === id) || EVENTS_DATA[0];
  const [registered, setRegistered] = useState(false);

  return (
    <div className="page-container">
      <Link to="/events" className="view-all-link" style={{ marginBottom: '16px' }}>
        <ArrowLeft size={16} /> Back to Events
      </Link>

      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '1px solid var(--border-light)',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <img
          src={event.image}
          alt={event.title}
          style={{ width: '100%', height: '280px', objectFit: 'cover' }}
        />
        <div style={{ padding: '28px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
            <span className="badge-pill">{event.category}</span>
            <span className="badge-pill" style={{ backgroundColor: '#E8F5E9', color: '#2E7D32' }}>
              {event.eligibility}
            </span>
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '16px' }}>{event.title}</h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px', paddingBottom: '20px', borderBottom: '1px solid var(--border-light)', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={18} color="var(--maroon-primary)" />
              <span style={{ fontWeight: '600', fontSize: '0.92rem' }}>{event.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={18} color="var(--maroon-primary)" />
              <span style={{ fontWeight: '600', fontSize: '0.92rem' }}>{event.venue}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={18} color="var(--maroon-primary)" />
              <span style={{ fontWeight: '600', fontSize: '0.92rem' }}>
                {event.seats} Seats ({event.registered} Registered)
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '28px', alignItems: 'start' }}>
            <div>
              <h3 style={{ fontWeight: '700', marginBottom: '8px' }}>About the Event</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>{event.description}</p>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                <strong>Registration Deadline:</strong> {event.deadline}
              </div>
            </div>

            <div style={{ backgroundColor: 'var(--bg-cream)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <button
                className="btn-maroon"
                style={{ width: '100%', marginBottom: '16px' }}
                onClick={() => setRegistered(true)}
              >
                {registered ? 'Registered ✓' : 'Register Now'}
              </button>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Organised by</div>
              <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{event.club}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}