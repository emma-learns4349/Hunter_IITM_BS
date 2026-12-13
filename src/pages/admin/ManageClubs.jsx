import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';

export default function ManageClubs() {
  const { token } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    category: 'Technical',
    facultyMentor: '',
    description: '',
  });

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/clubs`);
        const data = await res.json();
        if (res.ok) setClubs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClubs();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/clubs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to add club');

      setClubs([...clubs, data]);
      setShowForm(false);
      setFormData({ name: '', tagline: '', category: 'Technical', facultyMentor: '', description: '' });
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this club?')) return;
    try {
      const res = await fetch(`${API_BASE_URL}/clubs/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setClubs(clubs.filter((c) => c.id !== id));
      }
    } catch (err) {
      alert('Failed to delete club');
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
        <h1 style={{ fontSize: '1.6rem', fontWeight: '800' }}>Manage Clubs</h1>
        <button className="btn-maroon" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Club'}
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
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Club Name *</label>
            <input
              type="text"
              required
              placeholder="e.g., Data Science Society"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Tagline *</label>
            <input
              type="text"
              required
              placeholder="e.g., Insights from Data"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              style={inputStyle}
            />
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
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Faculty Mentor *</label>
            <input
              type="text"
              required
              placeholder="e.g., Prof. R. Madhavan"
              value={formData.facultyMentor}
              onChange={(e) => setFormData({ ...formData, facultyMentor: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Description *</label>
            <textarea
              required
              rows="2"
              placeholder="Club mission and activities..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" disabled={submitting} className="btn-maroon">
              {submitting ? 'Saving...' : 'Save Club'}
            </button>
          </div>
        </form>
      )}

      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        {loading ? (
          <p style={{ padding: '20px', color: 'var(--text-muted)' }}>Loading clubs...</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--bg-surface)' }}>
              <tr>
                <th style={{ padding: '14px' }}>Club Name</th>
                <th style={{ padding: '14px' }}>Category</th>
                <th style={{ padding: '14px' }}>Members</th>
                <th style={{ padding: '14px' }}>Faculty Mentor</th>
                <th style={{ padding: '14px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {clubs.map((c) => (
                <tr key={c.id} style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '14px', fontWeight: '600' }}>{c.name}</td>
                  <td style={{ padding: '14px' }}>{c.category}</td>
                  <td style={{ padding: '14px' }}>{c.members}</td>
                  <td style={{ padding: '14px' }}>{c.facultyMentor}</td>
                  <td style={{ padding: '14px' }}>
                    <button
                      onClick={() => handleDelete(c.id)}
                      title="Delete Club"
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