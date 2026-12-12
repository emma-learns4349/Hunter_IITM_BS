import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CLUBS_DATA, EVENTS_DATA } from '../../data/mockdata';
import './ClubDetails.css';

export default function ClubDetails() {
  const { id } = useParams();
  const club = CLUBS_DATA.find((c) => c.id === id) || CLUBS_DATA[0];
  const [activeTab, setActiveTab] = useState('About');
  const [joined, setJoined] = useState(false);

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
        <button className="btn-maroon" onClick={() => setJoined(!joined)}>
          {joined ? 'Joined ✓' : 'Join Club'}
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
          <div style={{ fontSize: '0.9rem' }}>
            <strong>Faculty Mentor:</strong> {club.facultyMentor}
          </div>
        </div>

        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '12px' }}>Upcoming Events</h3>
          {EVENTS_DATA.slice(0, 2).map((ev) => (
            <div key={ev.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{ev.title}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{ev.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
