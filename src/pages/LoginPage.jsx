import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, API } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(''); setLoading(true);
    try {
      const r = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await r.json();
      if (!r.ok) { setErr(data.error || 'Login failed'); return; }
      login(data.token, data.user);
      nav(data.user.role === 'creator' ? '/dashboard' : data.user.isSubscribed ? '/feed' : '/subscribe');
    } catch { setErr('Connection error'); }
    finally { setLoading(false); }
  }

  return (
    <div style={s.wrap}>
      <div style={s.box}>
        <div style={s.logo}>✦ Daisy Melanin</div>
        <h2 style={s.h2}>Welcome back</h2>
        <p style={s.sub}>Sign in to access your subscription</p>
        <form onSubmit={submit} style={s.form}>
          <div>
            <label>Email</label>
            <input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="your@email.com" required />
          </div>
          <div>
            <label>Password</label>
            <input type="password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} placeholder="••••••••" required />
          </div>
          {err && <p className="err">{err}</p>}
          <button className="btn btn-gold btn-full" type="submit" disabled={loading}>
            {loading ? <span className="spinner" /> : 'Sign In'}
          </button>
        </form>
        <p style={s.switch}>No account? <Link to="/register" style={{color:'#d4a843'}}>Register free</Link></p>

        {/* Demo hint */}
        <div style={s.hint}>
          <strong>Demo creator login:</strong><br/>
          Email: daisy@demo.com · Password: daisy2026
        </div>
      </div>
    </div>
  );
}

const s = {
  wrap: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 },
  box: { background: '#161616', border: '1px solid #2a2a2a', borderRadius: 16, padding: '36px 32px', width: '100%', maxWidth: 400 },
  logo: { fontWeight: 800, fontSize: 18, color: '#d4a843', marginBottom: 20 },
  h2: { fontSize: 22, fontWeight: 700, marginBottom: 6 },
  sub: { color: '#a09890', fontSize: 13.5, marginBottom: 24 },
  form: { display: 'flex', flexDirection: 'column', gap: 14 },
  switch: { textAlign: 'center', marginTop: 20, fontSize: 13.5, color: '#a09890' },
  hint: { marginTop: 20, background: '#111', border: '1px solid #2a2a2a', borderRadius: 8, padding: '12px 14px', fontSize: 12, color: '#a09890', lineHeight: 1.7 }
};
