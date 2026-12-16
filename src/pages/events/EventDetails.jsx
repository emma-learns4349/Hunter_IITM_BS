import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowLeft } from 'lucide-react';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registered, setRegistered] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/events/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Event not found');
        setEvent(data);

        if (user && data.registeredUsers) {
          setRegistered(data.registeredUsers.includes(user._id));
        }
      } catch (err) {
        setFeedback({ type: 'error', text: err.message });
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id, user]);

  const handleRegister = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setSubmitting(true);
    setFeedback({ type: '', text: '' });

    try {
      const res = await fetch(`${API_BASE_URL}/events/${id}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setRegistered(true);
      setEvent((prev) => ({ ...prev, registered: data.registeredCount }));
      setFeedback({ type: 'success', text: data.message });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="page-container"><p style={{ color: 'var(--text-muted)' }}>Loading event details...</p></div>;
  }

  if (!event) {
    return (
      <div className="page-container">
        <Link to="/events" className="view-all-link" style={{ marginBottom: '16px' }}>
          <ArrowLeft size={16} /> Back to Events
        </Link>
        <p style={{ color: '#C62828' }}>{feedback.text || 'Event not found'}</p>
      </div>
    );
  }

  const isFull = event.registered >= event.seats;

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
              {feedback.text && (
                <div style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontSize: '0.82rem',
                  marginBottom: '12px',
                  backgroundColor: feedback.type === 'error' ? '#FFEBEE' : '#E8F5E9',
                  color: feedback.type === 'error' ? '#C62828' : '#2E7D32',
                }}>
                  {feedback.text}
                </div>
              )}

              <button
                className="btn-maroon"
                disabled={registered || isFull || submitting}
                style={{ width: '100%', marginBottom: '16px', opacity: (registered || isFull) ? 0.75 : 1 }}
                onClick={handleRegister}
              >
                {registered ? 'Registered ✓' : isFull ? 'Seats Full' : submitting ? 'Registering...' : 'Register Now'}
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