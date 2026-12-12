import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/student/dashboard');
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid var(--border-light)',
    marginBottom: '14px',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: '460px',
          width: '100%',
          backgroundColor: '#FFFFFF',
          padding: '36px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <h1 style={{ fontSize: '1.65rem', fontWeight: '800', marginBottom: '4px' }}>Sign Up</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>Join the community!</p>

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>Full Name</label>
        <input type="text" required placeholder="Ananya Sharma" style={inputStyle} />

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>IITM Email</label>
        <input type="email" required placeholder="24bs0101@ds.study.iitm.ac.in" style={inputStyle} />

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>Roll Number</label>
        <input type="text" required placeholder="24BS0101" style={inputStyle} />

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>Programme</label>
        <select style={inputStyle}>
          <option>BS in Data Science and Applications</option>
          <option>BS in Electronic Systems</option>
        </select>

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>Password</label>
        <input type="password" required placeholder="Create password" style={inputStyle} />

        <button type="submit" className="btn-maroon" style={{ width: '100%', marginTop: '6px' }}>
          Create Account
        </button>

        <p style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '16px', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--maroon-primary)', fontWeight: '700' }}>Login</Link>
        </p>
      </form>
    </div>
  );
}