import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Bell, Flame } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/mockdata';

export default function Navbar({ isAuthenticated = false }) {
  const navLinkStyle = ({ isActive }) => ({
    fontWeight: isActive ? '700' : '500',
    color: isActive ? 'var(--maroon-primary)' : 'var(--text-dark)',
    borderBottom: isActive ? '2px solid var(--maroon-primary)' : '2px solid transparent',
    padding: '6px 4px',
    fontSize: '0.92rem',
  });

  return (
    <header style={{
      backgroundColor: 'var(--bg-cream)',
      borderBottom: '1px solid var(--border-light)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--maroon-primary)',
            border: '2px solid var(--gold-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#F7EFE2',
          }}>
            <Flame size={20} />
          </div>
          <div>
            <div style={{ fontWeight: '800', fontSize: '1.15rem', color: 'var(--maroon-primary)', letterSpacing: '0.5px', lineHeight: 1.1 }}>
              HUNTER
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '500' }}>
              IIT Madras BS Community Portal
            </div>
          </div>
        </Link>

        {/* Center Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <NavLink to="/" style={navLinkStyle}>Home</NavLink>
          <NavLink to="/clubs" style={navLinkStyle}>Clubs</NavLink>
          <NavLink to="/houses" style={navLinkStyle}>Houses</NavLink>
          <NavLink to="/events" style={navLinkStyle}>Events</NavLink>
          <NavLink to="/student/activities" style={navLinkStyle}>Activities</NavLink>
        </nav>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="btn-outline" style={{ padding: '7px 16px' }}>Login</Link>
              <Link to="/signup" className="btn-maroon" style={{ padding: '8px 18px' }}>Sign Up</Link>
            </>
          ) : (
            <>
              <button style={{ background: 'transparent', color: 'var(--text-muted)', padding: '6px' }}>
                <Search size={19} />
              </button>
              <button style={{ background: 'transparent', color: 'var(--text-muted)', padding: '6px' }}>
                <Bell size={19} />
              </button>
              <Link to="/student/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <img
                  src={STUDENT_PROFILE.avatar}
                  alt={STUDENT_PROFILE.name}
                  style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--maroon-primary)' }}
                />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}