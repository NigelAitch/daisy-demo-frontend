import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function CustomOrderPage() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ type: 'video', details: '', budget: '' });
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!user) { nav('/register'); return; }
    setSent(true);
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: '#161616', border: '1px solid #2a2a2a', borderRadius: 16, padding: '32px 28px', width: '100%', maxWidth: 480 }}>
        {sent ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>💛</div>
            <h2>Order Submitted!</h2>
            <p style={{ color: '#a09890', marginTop: 8, lineHeight: 1.7 }}>
              Daisy will review your request and get back to you via chat within 24 hours with pricing and availability.
            </p>
            <button className="btn btn-gold" style={{ marginTop: 20 }} onClick={() => nav('/chat')}>
              View Chat
            </button>
          </div>
        ) : (
          <>
            <h2 style={{ fontSize: 20, marginBottom: 6 }}>📝 Custom Order</h2>
            <p style={{ color: '#a09890', fontSize: 13.5, marginBottom: 22, lineHeight: 1.6 }}>
              Request personalised content from Daisy. She'll review and send you a price quote via chat.
            </p>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label>Content Type</label>
                <select value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
                  <option value="video">Custom Video</option>
                  <option value="photo">Photo Set</option>
                  <option value="video_call">Video Call</option>
                  <option value="voice">Voice Note</option>
                </select>
              </div>
              <div>
                <label>Tell Daisy what you want</label>
                <textarea value={form.details} onChange={e=>setForm(f=>({...f,details:e.target.value}))} placeholder="Describe your request in detail…" rows={4} required />
              </div>
              <div>
                <label>Your budget ($) — optional</label>
                <input value={form.budget} onChange={e=>setForm(f=>({...f,budget:e.target.value}))} placeholder="e.g. 50" />
              </div>
              <button className="btn btn-gold btn-full" type="submit">Submit Request</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
