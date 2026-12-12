import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{
        maxWidth: '420px',
        width: '100%',
        backgroundColor: '#FFFFFF',
        padding: '36px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-light)',
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '6px' }}>Reset Password</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '20px' }}>
          Enter your IITM student email to receive a password reset link.
        </p>
        {sent ? (
          <div style={{ padding: '14px', backgroundColor: '#E8F5E9', color: '#2E7D32', borderRadius: '8px', marginBottom: '16px', fontSize: '0.88rem' }}>
            Reset instructions sent to your inbox!
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input
              type="email"
              required
              placeholder="Enter your IITM email"
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '16px' }}
            />
            <button type="submit" className="btn-maroon" style={{ width: '100%' }}>Send Reset Link</button>
          </form>
        )}
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <Link to="/login" style={{ fontSize: '0.85rem', color: 'var(--maroon-primary)', fontWeight: '600' }}>
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}