// src/pages/student/MyEvents.jsx
import React from 'react';
import { EVENTS_DATA } from '../../data/mockdata';
import EventCard from '../../components/EventCard';

export default function MyEvents() {
  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>My Event Registrations</h1>
      <div className="grid-3">
        {EVENTS_DATA.slice(0, 3).map((event) => (
          <EventCard key={event.id} event={event} showRegisterButton={false} />
        ))}
      </div>
    </div>
  );
}