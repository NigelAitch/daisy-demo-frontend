import { useState } from 'react';

export default function AgeGate({ onEnter }) {
  const [refused, setRefused] = useState(false);

  if (refused) return (
    <div style={overlay}>
      <div style={box}>
        <p style={{ color: '#a09890', textAlign: 'center' }}>
          You must be 18 or older to access this site.<br />
          Please leave.
        </p>
      </div>
    </div>
  );

  return (
    <div style={overlay}>
      <div style={box}>
        <div style={{ fontSize: 36, marginBottom: 8, textAlign: 'center' }}>🔞</div>
        <h2 style={{ textAlign: 'center', marginBottom: 8, fontSize: 20 }}>Adults Only</h2>
        <p style={{ color: '#a09890', textAlign: 'center', fontSize: 13.5, marginBottom: 24, lineHeight: 1.6 }}>
          This website contains adult content intended for viewers aged 18 or older.
          By entering, you confirm you are of legal age and agree to the Terms of Service.
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-gold" style={{ flex: 1 }} onClick={onEnter}>
            I am 18+ — Enter
          </button>
          <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setRefused(true)}>
            Leave
          </button>
        </div>
      </div>
    </div>
  );
}

const overlay = {
  position: 'fixed', inset: 0, background: 'rgba(0,0,0,.96)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  zIndex: 9999, padding: 20
};
const box = {
  background: '#161616', border: '1px solid #2a2a2a', borderRadius: 16,
  padding: '36px 28px', maxWidth: 420, width: '100%'
};
