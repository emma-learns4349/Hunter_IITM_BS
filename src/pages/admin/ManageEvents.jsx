import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';

export default function ManageEvents() {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Technical',
    eligibility: 'Open to All',
    date: '',
    venue: '',
    seats: 100,
    club: '',
    deadline: '',
    description: '',
  });

  const fetchData = async () => {
    try {
      const [evRes, clRes] = await Promise.all([
        fetch(`${API_BASE_URL}/events`),
        fetch(`${API_BASE_URL}/clubs`),
      ]);
      const evData = await evRes.json();
      const clData = await clRes.json();

      if (evRes.ok) setEvents(evData);
      if (clRes.ok) {
        setClubs(clData);
        if (clData.length > 0 && !formData.club) {
          setFormData((prev) => ({ ...prev, club: clData[0].name }));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create event');

      setEvents([data, ...events]);
      setShowForm(false);
      setFormData({
        title: '',
        category: 'Technical',
        eligibility: 'Open to All',
        date: '',
        venue: '',
        seats: 100,
        club: clubs[0]?.name || '',
        deadline: '',
        description: '',
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/events/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setEvents(events.filter((ev) => ev.id !== id));
      }
    } catch (err) {
      alert('Failed to delete event');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: '8px',
    border: '1px solid var(--border-light)',
    fontSize: '0.88rem',
  };

  return (
    <div>
      <div className="section-header">
        <h1 style={{ fontSize: '1.6rem', fontWeight: '800' }}>Manage Events</h1>
        <button className="btn-maroon" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Create Event'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          style={{
            backgroundColor: '#FFFFFF',
            padding: '22px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-light)',
            marginBottom: '24px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '14px',
          }}
        >
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Event Title *</label>
            <input
              type="text"
              required
              placeholder="e.g., AI & ML Bootcamp"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Organising Club *</label>
            <select
              value={formData.club}
              onChange={(e) => setFormData({ ...formData, club: e.target.value })}
              style={inputStyle}
            >
              {clubs.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              style={inputStyle}
            >
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Sports">Sports</option>
              <option value="Workshop">Workshop</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Date & Time *</label>
            <input
              type="text"
              required
              placeholder="e.g., May 15, 2026 • 5:00 PM"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Venue *</label>
            <input
              type="text"
              required
              placeholder="e.g., Online / Lecture Hall A"
              value={formData.venue}
              onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Total Seats *</label>
            <input
              type="number"
              required
              min="1"
              value={formData.seats}
              onChange={(e) => setFormData({ ...formData, seats: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Registration Deadline *</label>
            <input
              type="text"
              required
              placeholder="e.g., May 14, 2026"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Eligibility</label>
            <input
              type="text"
              value={formData.eligibility}
              onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Description *</label>
            <textarea
              required
              rows="2"
              placeholder="Brief overview of the event..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" disabled={submitting} className="btn-maroon">
              {submitting ? 'Creating...' : 'Publish Event'}
            </button>
          </div>
        </form>
      )}

      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        {loading ? (
          <p style={{ padding: '20px', color: 'var(--text-muted)' }}>Loading events...</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--bg-surface)' }}>
              <tr>
                <th style={{ padding: '14px' }}>Event</th>
                <th style={{ padding: '14px' }}>Club</th>
                <th style={{ padding: '14px' }}>Date</th>
                <th style={{ padding: '14px' }}>Registrations</th>
                <th style={{ padding: '14px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.id} style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '14px', fontWeight: '600' }}>{e.title}</td>
                  <td style={{ padding: '14px' }}>{e.club}</td>
                  <td style={{ padding: '14px' }}>{e.date}</td>
                  <td style={{ padding: '14px' }}>{e.registered} / {e.seats}</td>
                  <td style={{ padding: '14px' }}>
                    <button
                      onClick={() => handleDelete(e.id)}
                      title="Delete Event"
                      style={{ background: 'transparent', border: 'none', color: '#C62828', cursor: 'pointer' }}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}