import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollNo: '',
    programme: 'BS in Data Science and Applications',
    password: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await signup(formData);
      navigate('/student/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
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

        {error && (
          <div style={{ padding: '10px 14px', backgroundColor: '#FFEBEE', color: '#C62828', borderRadius: '8px', fontSize: '0.84rem', marginBottom: '14px' }}>
            {error}
          </div>
        )}

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>Full Name</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Ananya Sharma"
          style={inputStyle}
        />

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>IITM Email</label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="24bs0101@ds.study.iitm.ac.in"
          style={inputStyle}
        />

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>Roll Number</label>
        <input
          type="text"
          name="rollNo"
          required
          value={formData.rollNo}
          onChange={handleChange}
          placeholder="24BS0101"
          style={inputStyle}
        />

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>Programme</label>
        <select name="programme" value={formData.programme} onChange={handleChange} style={inputStyle}>
          <option value="BS in Data Science and Applications">BS in Data Science and Applications</option>
          <option value="BS in Electronic Systems">BS in Electronic Systems</option>
        </select>

        <label style={{ fontSize: '0.82rem', fontWeight: '600' }}>Password</label>
        <input
          type="password"
          name="password"
          required
          value={formData.password}
          onChange={handleChange}
          placeholder="Create password"
          style={inputStyle}
        />

        <button type="submit" disabled={submitting} className="btn-maroon" style={{ width: '100%', marginTop: '6px' }}>
          {submitting ? 'Creating Account...' : 'Create Account'}
        </button>

        <p style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '16px', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--maroon-primary)', fontWeight: '700' }}>Login</Link>
        </p>
      </form>
    </div>
  );
}