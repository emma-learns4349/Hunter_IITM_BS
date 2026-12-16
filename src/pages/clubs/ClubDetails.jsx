import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';
import './ClubDetails.css';

export default function ClubDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const [club, setClub] = useState(null);
  const [clubEvents, setClubEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('About');
  const [joined, setJoined] = useState(false);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const fetchClubDetails = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/clubs/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Club not found');

        setClub(data.club);
        setClubEvents(data.events || []);

        if (user && data.club.membersList) {
          setJoined(data.club.membersList.includes(user._id));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClubDetails();
  }, [id, user]);

  const handleToggleJoin = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setJoining(true);
    try {
      const res = await fetch(`${API_BASE_URL}/clubs/${id}/join`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to update membership');

      setJoined(data.joined);
      setClub((prev) => ({ ...prev, members: data.members }));
    } catch (err) {
      alert(err.message);
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return <div className="page-container"><p style={{ color: 'var(--text-muted)' }}>Loading club details...</p></div>;
  }

  if (!club) {
    return <div className="page-container"><p style={{ color: '#C62828' }}>Club not found.</p></div>;
  }

  return (
    <div className="page-container">
      {/* Banner */}
      <div
        className="detail-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(35,10,12,0.9) 0%, rgba(35,10,12,0.55) 100%), url(${club.banner})`,
        }}
      >
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>{club.name}</h1>
          <p style={{ opacity: 0.9, fontSize: '1rem' }}>{club.tagline}</p>
        </div>
        <button className="btn-maroon" disabled={joining} onClick={handleToggleJoin}>
          {joining ? 'Updating...' : joined ? 'Joined ✓' : 'Join Club'}
        </button>
      </div>

      {/* Tabs */}
      <div className="tab-bar">
        {['About', 'Events', 'Members', 'Gallery', 'Achievements'].map((tab) => (
          <button
            key={tab}
            className={`tab-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '10px' }}>About the Club</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>{club.description}</p>
          <div style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
            <strong>Faculty Mentor:</strong> {club.facultyMentor}
          </div>
          <div style={{ fontSize: '0.9rem' }}>
            <strong>Active Members:</strong> {club.members}
          </div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '12px' }}>Club Events</h3>
          {clubEvents.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No upcoming events for this club yet.</p>
          ) : (
            clubEvents.map((ev) => (
              <Link
                key={ev.id}
                to={`/events/${ev.id}`}
                style={{ display: 'block', padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}
              >
                <div style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-dark)' }}>{ev.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{ev.date}</div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}