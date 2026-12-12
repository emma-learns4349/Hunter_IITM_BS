// src/pages/student/MyClubs.jsx
import React from 'react';
import { CLUBS_DATA } from '../../data/mockdata';
import ClubCard from '../../components/ClubCard';

export default function MyClubs() {
  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>My Clubs</h1>
      <div className="grid-3">
        {CLUBS_DATA.slice(0, 3).map((club) => (
          <ClubCard key={club.id} club={club} />
        ))}
      </div>
    </div>
  );
}