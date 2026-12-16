import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Flame, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { FEATURES } from '../config/features';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkStyle = ({ isActive }) => ({
    fontWeight: isActive ? '700' : '500',
    color: isActive ? 'var(--maroon-primary)' : 'var(--text-dark)',
    borderBottom: isActive ? '2px solid var(--maroon-primary)' : '2px solid transparent',
    padding: '6px 4px',
    fontSize: '0.92rem',
  });

  const dashboardPath = user?.role === 'Admin' ? '/admin/dashboard' : '/student/dashboard';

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
          {FEATURES.HOUSES && <NavLink to="/houses" style={navLinkStyle}>Houses</NavLink>}
          <NavLink to="/events" style={navLinkStyle}>Events</NavLink>
          {user && (
            <NavLink to={dashboardPath} style={navLinkStyle}>
              Dashboard
            </NavLink>
          )}
        </nav>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {!user ? (
            <>
              <Link to="/login" className="btn-outline" style={{ padding: '7px 16px' }}>Login</Link>
              <Link to="/signup" className="btn-maroon" style={{ padding: '8px 18px' }}>Sign Up</Link>
            </>
          ) : (
            <>
              <Link
                to={dashboardPath}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
                title="Go to Dashboard"
              >
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={user.name}
                  style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--maroon-primary)' }}
                />
                <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-dark)' }}>
                  {user.name.split(' ')[0]}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                title="Logout"
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-light)',
                  borderRadius: '8px',
                  color: 'var(--text-muted)',
                  padding: '6px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                }}
              >
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}