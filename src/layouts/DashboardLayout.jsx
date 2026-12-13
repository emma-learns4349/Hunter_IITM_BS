import React from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, User, Users, Shield, Calendar, Activity,
  Award, Bell, LogOut, Flame, BarChart2, ClipboardCheck, Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { FEATURES } from '../config/features';

export default function DashboardLayout({ role = 'student' }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const houseSlug = user?.house ? user.house.toLowerCase() : 'sundarbans';

const studentLinks = [
  { to: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/student/profile', label: 'My Profile', icon: <User size={18} /> },
  { to: '/student/clubs', label: 'My Clubs', icon: <Users size={18} /> },
  ...(FEATURES.HOUSES ? [{ to: `/houses/${houseSlug}`, label: 'My House', icon: <Shield size={18} /> }] : []),
  { to: '/student/events', label: 'Registrations', icon: <Calendar size={18} /> },
  { to: '/student/activities', label: 'Activities', icon: <Activity size={18} /> },
];

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { to: '/admin/events', label: 'Events', icon: <Calendar size={18} /> },
  { to: '/admin/clubs', label: 'Clubs', icon: <Users size={18} /> },
  ...(FEATURES.HOUSES ? [{ to: '/admin/houses', label: 'Houses', icon: <Shield size={18} /> }] : []),
  { to: '/admin/attendance', label: 'Attendance', icon: <ClipboardCheck size={18} /> },
  { to: '/admin/participants', label: 'Participants', icon: <User size={18} /> },
  { to: '/admin/reports', label: 'Reports', icon: <BarChart2 size={18} /> },
  { to: '/admin/students', label: 'Students', icon: <Award size={18} /> },
];

  const links = role === 'admin' ? adminLinks : studentLinks;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-cream)' }}>
      {/* Maroon Left Sidebar */}
      <aside style={{
        width: '240px',
        backgroundColor: 'var(--maroon-primary)',
        color: '#FAF5EE',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '20px 14px',
        flexShrink: 0,
      }}>
        <div>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 8px 24px', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '2px solid var(--gold-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Flame size={18} color="#F7EFE2" />
            </div>
            <div>
              <div style={{ fontWeight: '800', fontSize: '1.05rem', letterSpacing: '0.5px' }}>HUNTER</div>
              <div style={{ fontSize: '0.65rem', opacity: 0.8 }}>IIT Madras BS Portal</div>
            </div>
          </Link>

          <nav style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? '600' : '400',
                  backgroundColor: isActive ? 'rgba(255,255,255,0.16)' : 'transparent',
                  color: '#FAF5EE',
                })}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 14px',
            borderRadius: '8px',
            fontSize: '0.9rem',
            color: '#FAF5EE',
            opacity: 0.85,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            width: '100%',
            textAlign: 'left',
          }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Bar */}
        <header style={{
          height: '64px',
          borderBottom: '1px solid var(--border-light)',
          padding: '0 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'var(--bg-cream)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--border-light)',
            borderRadius: '8px',
            padding: '7px 14px',
            width: '300px',
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search anything..."
              style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.85rem' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Bell size={19} color="var(--text-muted)" />
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                alt={user?.name || 'User'}
                style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div style={{ fontSize: '0.85rem' }}>
                <div style={{ fontWeight: '600' }}>{user?.name || (role === 'admin' ? 'Admin' : 'Student')}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {user?.role || (role === 'admin' ? 'Portal Coordinator' : 'Student')}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main style={{ padding: '28px', flex: 1 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
} 