import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Flame } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const user = await login(email, password);
      if (user.role === 'Admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.2fr',
        maxWidth: '860px',
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--border-light)',
      }}>
        {/* Left Maroon Brand Panel */}
        <div style={{
          backgroundColor: 'var(--maroon-primary)',
          color: '#FAF5EE',
          padding: '40px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            border: '2px solid var(--gold-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}>
            <Flame size={34} color="#F7EFE2" />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '1px' }}>HUNTER</h2>
          <p style={{ fontSize: '0.88rem', opacity: 0.85, marginTop: '6px' }}>IIT Madras BS Community Portal</p>
        </div>

        {/* Right Form */}
        <form onSubmit={handleSubmit} style={{ padding: '44px 40px' }}>
          <h1 style={{ fontSize: '1.65rem', fontWeight: '800', marginBottom: '4px' }}>Login</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>Welcome back!</p>

          {error && (
            <div style={{ padding: '10px 14px', backgroundColor: '#FFEBEE', color: '#C62828', borderRadius: '8px', fontSize: '0.84rem', marginBottom: '16px' }}>
              {error}
            </div>
          )}

          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>Email ID</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your IITM email"
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-light)',
              marginBottom: '16px',
            }}
          />

          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-light)',
              marginBottom: '12px',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', marginBottom: '22px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <input type="checkbox" /> Remember me
            </label>
            <Link to="/forgot-password" style={{ color: 'var(--maroon-primary)', fontWeight: '600' }}>
              Forgot Password?
            </Link>
          </div>

          <button type="submit" disabled={submitting} className="btn-maroon" style={{ width: '100%' }}>
            {submitting ? 'Logging in...' : 'Login'}
          </button>

          <p style={{ textAlign: 'center', fontSize: '0.85rem', marginTop: '18px', color: 'var(--text-muted)' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--maroon-primary)', fontWeight: '700' }}>Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}