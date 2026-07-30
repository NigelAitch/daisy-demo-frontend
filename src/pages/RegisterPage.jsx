import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { login, API } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(''); setLoading(true);
    try {
      const r = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await r.json();
      if (!r.ok) { setErr(data.error || 'Registration failed'); return; }
      login(data.token, data.user);
      nav('/subscribe');
    } catch { setErr('Connection error'); }
    finally { setLoading(false); }
  }

  return (
    <div style={s.wrap}>
      <div style={s.box}>
        <div style={s.logo}>✦ Daisy Melanin</div>
        <h2 style={s.h2}>Create your free account</h2>
        <p style={s.sub}>Join to subscribe and access exclusive content</p>
        <form onSubmit={submit} style={s.form}>
          <div>
            <label>Username</label>
            <input value={form.username} onChange={e=>setForm(f=>({...f,username:e.target.value}))} placeholder="Choose a username" required />
          </div>
          <div>
            <label>Email</label>
            <input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="your@email.com" required />
          </div>
          <div>
            <label>Password</label>
            <input type="password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} placeholder="Minimum 6 characters" minLength={6} required />
          </div>
          {err && <p className="err">{err}</p>}
          <button className="btn btn-gold btn-full" type="submit" disabled={loading}>
            {loading ? <span className="spinner" /> : 'Create Account'}
          </button>
        </form>
        <p style={s.switch}>Already have an account? <Link to="/login" style={{color:'#d4a843'}}>Sign In</Link></p>
        <p style={s.legal}>By registering you confirm you are 18+ and agree to our Terms of Service.</p>
      </div>
    </div>
  );
}

const s = {
  wrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 },
  box: { background: '#161616', border: '1px solid #2a2a2a', borderRadius: 16, padding: '36px 32px', width: '100%', maxWidth: 420 },
  logo: { fontWeight: 800, fontSize: 18, color: '#d4a843', marginBottom: 20 },
  h2: { fontSize: 22, fontWeight: 700, marginBottom: 6 },
  sub: { color: '#a09890', fontSize: 13.5, marginBottom: 24 },
  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  switch: { textAlign: 'center', marginTop: 20, fontSize: 13.5, color: '#a09890' },
  legal: { textAlign: 'center', marginTop: 12, fontSize: 11.5, color: '#555' }
};
