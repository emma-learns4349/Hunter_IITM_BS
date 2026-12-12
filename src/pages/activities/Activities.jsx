import React, { useState } from 'react';
import { Trophy, CheckCircle2, Clock, PlusCircle } from 'lucide-react';
import { STUDENT_PROFILE } from '../../data/mockdata';

const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'Astronomy Workshop',
    category: 'Technical',
    clubOrHouse: 'Astronomy Club',
    date: 'Apr 26, 2025',
    points: 30,
    status: 'Completed',
  },
  {
    id: 'act-2',
    title: 'Coding Club Hackathon',
    category: 'Technical',
    clubOrHouse: 'Coding Club',
    date: 'Apr 14, 2025',
    points: 50,
    status: 'Completed',
  },
  {
    id: 'act-3',
    title: 'House Sports Meet — Volunteer',
    category: 'Sports',
    clubOrHouse: 'Sundarbans House',
    date: 'May 03, 2025',
    points: 40,
    status: 'Completed',
  },
  {
    id: 'act-4',
    title: 'Inter-House Quiz Prelims',
    category: 'Cultural',
    clubOrHouse: 'Sundarbans House',
    date: 'May 12, 2025',
    points: 25,
    status: 'Pending Verification',
  },
];

const FILTERS = ['All', 'Completed', 'Pending Verification'];

export default function MyActivities() {
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [filter, setFilter] = useState('All');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Technical');

  const visibleActivities = activities.filter((item) =>
    filter === 'All' ? true : item.status === filter
  );

  const earnedPoints = activities
    .filter((item) => item.status === 'Completed')
    .reduce((sum, item) => sum + item.points, 0);

  const handleLogActivity = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const entry = {
      id: `act-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      clubOrHouse: `${STUDENT_PROFILE.house} House`,
      date: 'Upcoming / Logged',
      points: 20,
      status: 'Pending Verification',
    };

    setActivities([entry, ...activities]);
    setNewTitle('');
  };

  return (
    <div>
      {/* Header */}
      <div className="section-header" style={{ marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: '800', color: 'var(--text-dark)' }}>
            My Activities
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Track your club participation, house contributions, and earned points
          </p>
        </div>

        <div
          style={{
            backgroundColor: 'var(--gold-light)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <Trophy size={22} color="var(--gold-accent)" />
          <div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: '600' }}>
              Verified House Points
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--maroon-primary)' }}>
              {earnedPoints} pts
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs + Quick Log Form */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '14px',
          marginBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {FILTERS.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: '600',
                backgroundColor: filter === tab ? 'var(--maroon-primary)' : '#FFFFFF',
                color: filter === tab ? '#FFFFFF' : 'var(--text-dark)',
                border: '1px solid var(--border-light)',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleLogActivity} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Log an activity..."
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid var(--border-light)',
              backgroundColor: '#FFFFFF',
              fontSize: '0.85rem',
            }}
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              border: '1px solid var(--border-light)',
              backgroundColor: '#FFFFFF',
              fontSize: '0.85rem',
            }}
          >
            <option value="Technical">Technical</option>
            <option value="Cultural">Cultural</option>
            <option value="Sports">Sports</option>
          </select>
          <button type="submit" className="btn-maroon" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
            <PlusCircle size={15} /> Add
          </button>
        </form>
      </div>

      {/* Activities Table */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: 'var(--bg-surface)', fontSize: '0.85rem' }}>
            <tr>
              <th style={{ padding: '14px 18px' }}>Activity</th>
              <th style={{ padding: '14px 18px' }}>Club / House</th>
              <th style={{ padding: '14px 18px' }}>Date</th>
              <th style={{ padding: '14px 18px' }}>Points</th>
              <th style={{ padding: '14px 18px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleActivities.map((act) => (
              <tr key={act.id} style={{ borderTop: '1px solid var(--border-light)', fontSize: '0.9rem' }}>
                <td style={{ padding: '14px 18px' }}>
                  <div style={{ fontWeight: '700' }}>{act.title}</div>
                  <span className="badge-pill" style={{ marginTop: '4px', display: 'inline-block' }}>
                    {act.category}
                  </span>
                </td>
                <td style={{ padding: '14px 18px', color: 'var(--text-muted)' }}>{act.clubOrHouse}</td>
                <td style={{ padding: '14px 18px', color: 'var(--text-muted)' }}>{act.date}</td>
                <td style={{ padding: '14px 18px', fontWeight: '700', color: 'var(--maroon-primary)' }}>
                  +{act.points} pts
                </td>
                <td style={{ padding: '14px 18px' }}>
                  {act.status === 'Completed' ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                        fontWeight: '600',
                        backgroundColor: '#E8F5E9',
                        color: '#2E7D32',
                      }}
                    >
                      <CheckCircle2 size={14} /> Completed
                    </span>
                  ) : (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                        fontWeight: '600',
                        backgroundColor: '#FFF8E1',
                        color: '#9A6700',
                      }}
                    >
                      <Clock size={14} /> Pending Verification
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}