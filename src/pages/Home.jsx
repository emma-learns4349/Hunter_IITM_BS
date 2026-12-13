import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EVENTS_DATA, HOUSES_DATA } from '../data/mockdata';
import EventCard from '../components/EventCard';
import { API_BASE_URL } from '../context/AuthContext';
import { FEATURES } from '../config/features';

export default function Home() {
  const [events, setEvents] = useState(EVENTS_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/events`);
        const data = await res.json();
        if (res.ok && Array.isArray(data) && data.length > 0) {
          setEvents(data);
        }
      } catch (err) {
        console.error('Failed to fetch home events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="page-container">
      {/* Hero Banner */}
      <section style={{
        position: 'relative',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        minHeight: '360px',
        display: 'flex',
        alignItems: 'center',
        padding: '48px',
        marginBottom: '36px',
        backgroundImage: `linear-gradient(90deg, rgba(43, 12, 14, 0.88) 0%, rgba(43, 12, 14, 0.45) 60%, rgba(43, 12, 14, 0.15) 100%), url('/images/hero.png'), url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#FFFFFF',
      }}>
        <div style={{ maxWidth: '540px' }}>
          <h1 style={{ fontSize: '2.75rem', fontWeight: '800', lineHeight: 1.15, marginBottom: '16px' }}>
            Beyond Academics.<br />Into Community.
          </h1>
          <p style={{ fontSize: '1.05rem', opacity: 0.9, marginBottom: '28px', lineHeight: 1.6 }}>
            {FEATURES.HOUSES
              ? 'Discover the clubs, houses, people and events that make the IITM BS community thrive.'
              : 'Discover the clubs, people and events that make the IITM BS community thrive.'}
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/events" className="btn-maroon">
              Explore Events <ArrowRight size={16} />
            </Link>
            <Link to="/clubs" className="btn-glass">
              Discover Clubs
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Section: Full-width Events when Houses is off, or 2:1 Split when Houses is on */}
      <div style={{ display: 'grid', gridTemplateColumns: FEATURES.HOUSES ? '2fr 1fr' : '1fr', gap: '28px' }}>
        {/* Upcoming Events */}
        <div>
          <div className="section-header">
            <h2 className="section-title">Upcoming Events</h2>
            <Link to="/events" className="view-all-link">View All <ArrowRight size={15} /></Link>
          </div>
          {loading ? (
            <p style={{ color: 'var(--text-muted)' }}>Loading upcoming events...</p>
          ) : (
            <div className="grid-3">
              {events.slice(0, 3).map((ev) => (
                <EventCard key={ev.id} event={ev} showRegisterButton={false} />
              ))}
            </div>
          )}
        </div>

        {/* Our Houses Widget — hidden when FEATURES.HOUSES is false */}
        {FEATURES.HOUSES && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Our Houses</h2>
              <Link to="/houses" className="view-all-link">View All <ArrowRight size={15} /></Link>
            </div>
            <div style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              padding: '20px',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '16px' }}>
                {HOUSES_DATA.slice(0, 3).map((house) => (
                  <Link
                    key={house.id}
                    to={`/houses/${house.id}`}
                    style={{
                      backgroundColor: '#F5EBDD',
                      borderRadius: '10px',
                      padding: '14px 8px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '2rem', marginBottom: '6px' }}>{house.animal}</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: '700' }}>{house.name}</div>
                  </Link>
                ))}
              </div>
              <Link
                to="/houses"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '10px',
                  backgroundColor: 'var(--bg-surface)',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  color: 'var(--maroon-primary)',
                }}
              >
                +9 more →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}