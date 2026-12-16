import React, { useState, useEffect } from 'react';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';
import { FEATURES } from '../../config/features';

export default function Participants() {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [participantData, setParticipantData] = useState(null);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadingList, setLoadingList] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/events`);
        const data = await res.json();
        if (res.ok && data.length > 0) {
          setEvents(data);
          setSelectedEventId(data[0].id);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingEvents(false);
      }
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    if (!selectedEventId || !token) return;

    const fetchParticipants = async () => {
      setLoadingList(true);
      try {
        const res = await fetch(`${API_BASE_URL}/events/${selectedEventId}/participants`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setParticipantData(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingList(false);
      }
    };
    fetchParticipants();
  }, [selectedEventId, token]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: '800' }}>Event Participants</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            View registered students for each event
          </p>
        </div>

        {!loadingEvents && events.length > 0 && (
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            style={{
              padding: '9px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-light)',
              backgroundColor: '#FFFFFF',
              fontWeight: '600',
              minWidth: '240px',
            }}
          >
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title} ({ev.registered}/{ev.seats})
              </option>
            ))}
          </select>
        )}
      </div>

      <div style={{ backgroundColor: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        {loadingList ? (
          <p style={{ padding: '20px', color: 'var(--text-muted)' }}>Loading participants...</p>
        ) : !participantData || participantData.participants.length === 0 ? (
          <p style={{ padding: '24px', color: 'var(--text-muted)' }}>
            No students have registered for this event yet.
          </p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--bg-surface)' }}>
              <tr>
                <th style={{ padding: '14px' }}>#</th>
                <th style={{ padding: '14px' }}>Student Name</th>
                <th style={{ padding: '14px' }}>Roll No</th>
                <th style={{ padding: '14px' }}>Email</th>
                {FEATURES.HOUSES && <th style={{ padding: '14px' }}>House</th>}
                <th style={{ padding: '14px' }}>Programme</th>
              </tr>
            </thead>
            <tbody>
              {participantData.participants.map((student, idx) => (
                <tr key={student._id} style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '14px', color: 'var(--text-muted)' }}>{idx + 1}</td>
                  <td style={{ padding: '14px', fontWeight: '600' }}>{student.name}</td>
                  <td style={{ padding: '14px' }}>{student.rollNo}</td>
                  <td style={{ padding: '14px' }}>{student.email}</td>
                  {FEATURES.HOUSES && <td style={{ padding: '14px' }}>{student.house}</td>}
                  <td style={{ padding: '14px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{student.programme}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}