import React from 'react';
import { Flame, Globe, Youtube, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--maroon-primary)',
      color: '#FAF5EE',
      marginTop: '48px',
      padding: '20px 24px',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '1.5px solid var(--gold-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Flame size={16} color="#F7EFE2" />
          </div>
          <div>
            <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>HUNTER</div>
            <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>IIT Madras BS Community Portal</div>
          </div>
        </div>

        <div style={{ fontSize: '0.85rem', letterSpacing: '0.5px', opacity: 0.9 }}>
          Discover • Participate • Connect • Lead
        </div>

        <div style={{ display: 'flex', gap: '14px', opacity: 0.9 }}>
          <Instagram size={18} />
          <Youtube size={18} />
          <Globe size={18} />
          <Mail size={18} />
        </div>
      </div>
    </footer>
  );
}