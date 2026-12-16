import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../../components/EventCard';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';

export default function MyEvents() {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/student/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setEvents(data.registeredEvents || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchMyEvents();
  }, [token]);

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>My Event Registrations</h1>
      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading your registrations...</p>
      ) : events.length === 0 ? (
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>You have not registered for any events yet.</p>
          <Link to="/events" className="btn-maroon">Browse Events</Link>
        </div>
      ) : (
        <div className="grid-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} showRegisterButton={false} />
          ))}
        </div>
      )}
    </div>
  );
}