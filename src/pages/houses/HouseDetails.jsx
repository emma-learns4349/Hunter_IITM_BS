import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import { HOUSES_DATA } from '../../data/mockdata';
import './HouseDetails.css';

export default function HouseDetails() {
  const { id } = useParams();
  const house = HOUSES_DATA.find((h) => h.id === id) || HOUSES_DATA[10]; // Defaults to Sundarbans
  const [activeTab, setActiveTab] = useState('About');

  return (
    <div className="page-container">
      <div
        className="detail-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(28, 35, 22, 0.88) 0%, rgba(28, 35, 22, 0.45) 100%), url('https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=80')`,
        }}
      >
        <div>
          <h1 style={{ fontSize: '2.35rem', fontWeight: '800' }}>{house.name}</h1>
          <p style={{ opacity: 0.9, fontSize: '1.05rem' }}>{house.motto}</p>
        </div>
        <div style={{ fontSize: '3.5rem' }}>{house.animal}</div>
      </div>

      <div className="tab-bar">
        {['About', 'Members', 'Events', 'Activities', 'Achievements', 'Gallery'].map((tab) => (
          <button
            key={tab}
            className={`tab-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontWeight: '700', marginBottom: '10px' }}>About the House</h3>
          <p style={{ color: 'var(--text-muted)' }}>{house.description}</p>
        </div>

        <div className="house-points-box">
          <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px' }}>
            House Points
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Trophy size={32} color="var(--gold-accent)" />
            <span style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--text-dark)' }}>{house.points}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
