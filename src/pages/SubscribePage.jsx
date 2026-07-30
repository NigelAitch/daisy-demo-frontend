import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AVATAR = 'https://cdn77-image.gtflixtv.com/Id1ZhhhWbDK_CbddVVnk-g==,1989961200/9e3de984fb542704899f0394d9b488e69d7f9f9b/sheer/11761/headshot-341f9449d78dc51e6e0057ca636ca903.png?c=1&method=resize&f=jpg&w=149&height=149';

export default function SubscribePage() {
  const { user, token, refreshSubscription, API } = useAuth();
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  if (!user) return (
    <div style={s.wrap}>
      <div style={s.box}>
        <h2>Sign in to subscribe</h2>
        <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
          <Link to="/register"><button className="btn btn-gold">Register</button></Link>
          <Link to="/login"><button className="btn btn-outline">Sign In</button></Link>
        </div>
      </div>
    </div>
  );

  if (user.isSubscribed) return (
    <div style={s.wrap}>
      <div style={s.box}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
        <h2>You're subscribed!</h2>
        <p style={{ color: '#a09890', marginTop: 8 }}>Enjoy full access to Daisy's content.</p>
        <Link to="/feed"><button className="btn btn-gold" style={{ marginTop: 20 }}>Go to My Feed</button></Link>
      </div>
    </div>
  );

  async function checkout() {
    setErr(''); setLoading(true);
    try {
      const r = await fetch(`${API}/payments/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({})
      });
      const data = await r.json();
      if (!r.ok) { setErr(data.error || 'Checkout failed'); return; }
      if (data.demo) {
        // Demo mode — subscription already activated by backend
        const cr = await fetch(`${API}/payments/confirm`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
        const cd = await cr.json();
        refreshSubscription(cd.token);
        nav('/subscribe/success');
      } else {
        window.location.href = data.url;
      }
    } catch { setErr('Connection error — please try again'); }
    finally { setLoading(false); }
  }

  return (
    <div style={s.wrap}>
      <div style={s.box}>
        {/* Creator info */}
        <div style={s.creatorRow}>
          <img src={AVATAR} alt="Daisy" style={s.avatar} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Daisy Melanin</div>
            <div style={{ color: '#a09890', fontSize: 13 }}>@daisymelanin00</div>
          </div>
        </div>

        <h2 style={{ fontSize: 20, marginBottom: 8 }}>Full Access Subscription</h2>
        <div style={s.price}>$30<span style={{ fontSize: 16, color: '#a09890', fontWeight: 400 }}>/month</span></div>

        <ul style={s.perks}>
          {['Unlimited access to 170+ videos and 35+ photos', 'Direct private chat with Daisy', 'New content added regularly', 'Custom content requests', 'Cancel anytime'].map(p => (
            <li key={p} style={s.perk}><span style={{ color: '#d4a843' }}>✓</span> {p}</li>
          ))}
        </ul>

        {err && <p className="err">{err}</p>}

        <button className="btn btn-gold btn-full btn-lg" onClick={checkout} disabled={loading} style={{ marginTop: 8 }}>
          {loading ? <span className="spinner" /> : '🔒 Subscribe Now — $30/month'}
        </button>

        <div style={s.note}>
          🧪 <strong>Demo mode:</strong> Using test payment — no real card required.<br/>
          In production this connects to Stripe / CCBill with real card processing.
        </div>

        <p style={s.legal}>Secure checkout · Cancel anytime · 18+ only</p>
      </div>
    </div>
  );
}

const s = {
  wrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 },
  box: { background: '#161616', border: '1px solid #2a2a2a', borderRadius: 16, padding: '32px 28px', width: '100%', maxWidth: 440 },
  creatorRow: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22, paddingBottom: 22, borderBottom: '1px solid #222' },
  avatar: { width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: '2px solid #d4a843' },
  price: { fontSize: 40, fontWeight: 800, color: '#d4a843', marginBottom: 18 },
  perks: { listStyle: 'none', marginBottom: 22, display: 'flex', flexDirection: 'column', gap: 10 },
  perk: { display: 'flex', gap: 10, fontSize: 14, color: '#c0b8b0', alignItems: 'flex-start' },
  note: { marginTop: 14, background: '#0d1a0d', border: '1px solid #1a3a1a', borderRadius: 8, padding: '12px 14px', fontSize: 12.5, color: '#a09890', lineHeight: 1.7 },
  legal: { textAlign: 'center', marginTop: 14, fontSize: 11.5, color: '#555' }
};
