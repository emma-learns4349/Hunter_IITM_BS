import React, { useState, useEffect } from 'react';
import ClubCard from '../../components/ClubCard';
import SearchBar from '../../components/SearchBar';
import { API_BASE_URL } from '../../context/AuthContext';
import './Clubs.css';

const CATEGORIES = ['All Clubs', 'Technical', 'Cultural', 'Sports', 'Arts & Design', 'Social Impact', 'Entrepreneurship'];

export default function Clubs() {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Clubs');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/clubs`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to load clubs');
        setClubs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchClubs();
  }, []);

  const filteredClubs = clubs.filter((club) => {
    const matchesCat = selectedCategory === 'All Clubs' || club.category === selectedCategory;
    const matchesSearch = club.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="page-container">
      <div className="clubs-layout">
        {/* Left Category Sidebar */}
        <aside className="category-sidebar">
          <h3 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '12px', color: 'var(--text-muted)' }}>
            Categories
          </h3>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </aside>

        {/* Right Directory Grid */}
        <div>
          <div style={{ marginBottom: '20px' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '4px' }}>Clubs Directory</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '16px' }}>
              Explore the diverse clubs and societies at IITM BS
            </p>
            <SearchBar value={search} onChange={setSearch} placeholder="Search clubs..." />
          </div>

          {loading ? (
            <p style={{ color: 'var(--text-muted)' }}>Loading clubs...</p>
          ) : error ? (
            <p style={{ color: '#C62828' }}>{error}</p>
          ) : (
            <div className="grid-3">
              {filteredClubs.map((club) => (
                <ClubCard key={club.id} club={club} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}