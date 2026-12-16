import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ClubCard from '../../components/ClubCard';
import { useAuth, API_BASE_URL } from '../../context/AuthContext';

export default function MyClubs() {
  const { token } = useAuth();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyClubs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/student/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setClubs(data.joinedClubs || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchMyClubs();
  }, [token]);

  return (
    <div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '20px' }}>My Clubs</h1>
      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading your clubs...</p>
      ) : clubs.length === 0 ? (
        <div style={{ backgroundColor: '#FFFFFF', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '12px' }}>You haven&apos;t joined any clubs yet.</p>
          <Link to="/clubs" className="btn-maroon">Explore Clubs</Link>
        </div>
      ) : (
        <div className="grid-3">
          {clubs.map((club) => (
            <ClubCard key={club.id} club={club} />
          ))}
        </div>
      )}
    </div>
  );
}