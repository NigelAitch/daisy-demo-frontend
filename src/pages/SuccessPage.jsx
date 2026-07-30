import { useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SuccessPage() {
  const { token, refreshSubscription, API } = useAuth();
  const [params] = useSearchParams();
  const nav = useNavigate();

  useEffect(() => {
    // Confirm real Stripe session if coming from Stripe redirect
    const sessionId = params.get('session_id');
    if (sessionId && token) {
      fetch(`${API}/payments/confirm`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      }).then(r => r.json()).then(data => {
        refreshSubscription(data.token);
      }).catch(() => {});
    }
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#161616', border: '1px solid #2a2a2a', borderRadius: 16, padding: '40px 32px', maxWidth: 420, width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontSize: 24, marginBottom: 8 }}>You're in!</h2>
        <p style={{ color: '#a09890', marginBottom: 28, lineHeight: 1.7 }}>
          Welcome to Daisy's exclusive world. Your full access subscription is now active.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Link to="/feed"><button className="btn btn-gold btn-full btn-lg">🔥 Start Watching</button></Link>
          <Link to="/chat"><button className="btn btn-outline btn-full">💬 Message Daisy</button></Link>
          <Link to="/"><button className="btn btn-ghost btn-full">Back to Profile</button></Link>
        </div>
      </div>
    </div>
  );
}
