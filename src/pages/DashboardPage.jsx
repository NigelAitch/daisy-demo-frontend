import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const { user, token, API } = useAuth();
  const nav = useNavigate();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState({ subscribers: 0, posts: 0, messages: 0, monthlyRevenue: 0 });
  const [posts, setPosts] = useState([]);
  const [threads, setThreads] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', description: '', mediaUrl: '', thumbUrl: '', mediaType: 'video', access: 'subscriber', ppvPrice: 0 });
  const [posting, setPosting] = useState(false);
  const [postMsg, setPostMsg] = useState('');

  useEffect(() => {
    if (!user) { nav('/login'); return; }
    if (user.role !== 'creator') { nav('/'); return; }
    loadAll();
  }, [user]);

  async function loadAll() {
    const h = { Authorization: `Bearer ${token}` };
    const [s, p, t] = await Promise.all([
      fetch(`${API}/users/stats`, { headers: h }).then(r => r.json()),
      fetch(`${API}/posts/feed`, { headers: h }).then(r => r.json()),
      fetch(`${API}/users/messages/threads`, { headers: h }).then(r => r.json())
    ]);
    setStats(s); setPosts(Array.isArray(p) ? p : []); setThreads(Array.isArray(t) ? t : []);
  }

  async function createPost(e) {
    e.preventDefault(); setPosting(true); setPostMsg('');
    try {
      const r = await fetch(`${API}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...newPost, ppvPrice: +newPost.ppvPrice })
      });
      if (r.ok) {
        setPostMsg('✓ Post uploaded successfully!');
        setNewPost({ title: '', description: '', mediaUrl: '', thumbUrl: '', mediaType: 'video', access: 'subscriber', ppvPrice: 0 });
        loadAll();
      } else { setPostMsg('Upload failed'); }
    } catch { setPostMsg('Upload failed'); }
    finally { setPosting(false); }
  }

  async function deletePost(id) {
    await fetch(`${API}/posts/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    loadAll();
  }

  const tabs = ['overview', 'upload', 'content', 'messages'];

  return (
    <div style={{ minHeight: '100vh', padding: '28px 0 60px' }}>
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700 }}>Creator Dashboard</h1>
          <p style={{ color: '#a09890', fontSize: 13, marginTop: 3 }}>Welcome back, Daisy 💛</p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {tabs.map(t => (
            <button key={t} className={`btn btn-sm ${tab===t?'btn-gold':'btn-ghost'}`}
              onClick={() => setTab(t)} style={{ textTransform: 'capitalize' }}>{t}</button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div>
            <div style={s.statGrid}>
              {[
                { label: 'Subscribers', value: stats.subscribers, icon: '👥' },
                { label: 'Monthly Revenue', value: `$${stats.monthlyRevenue}`, icon: '💰' },
                { label: 'Total Posts', value: stats.posts, icon: '🎬' },
                { label: 'Messages', value: stats.messages, icon: '💬' }
              ].map(st => (
                <div key={st.label} className="card" style={s.statCard}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{st.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: '#d4a843' }}>{st.value}</div>
                  <div style={{ color: '#a09890', fontSize: 13, marginTop: 3 }}>{st.label}</div>
                </div>
              ))}
            </div>
            <div className="card" style={{ marginTop: 20 }}>
              <h3 style={{ marginBottom: 12, fontSize: 15 }}>Quick Actions</h3>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn btn-gold btn-sm" onClick={() => setTab('upload')}>+ Upload Content</button>
                <button className="btn btn-outline btn-sm" onClick={() => setTab('messages')}>View Messages</button>
                <button className="btn btn-ghost btn-sm" onClick={() => setTab('content')}>Manage Content</button>
              </div>
            </div>
          </div>
        )}

        {/* UPLOAD */}
        {tab === 'upload' && (
          <div className="card" style={{ maxWidth: 560 }}>
            <h3 style={{ marginBottom: 20, fontSize: 16 }}>Upload New Content</h3>
            <form onSubmit={createPost} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div><label>Title *</label><input value={newPost.title} onChange={e=>setNewPost(p=>({...p,title:e.target.value}))} placeholder="Content title" required /></div>
              <div><label>Description</label><textarea value={newPost.description} onChange={e=>setNewPost(p=>({...p,description:e.target.value}))} placeholder="Short caption…" rows={3} /></div>
              <div><label>Media URL * <span style={{color:'#666',fontWeight:400}}>(video or image URL)</span></label><input value={newPost.mediaUrl} onChange={e=>setNewPost(p=>({...p,mediaUrl:e.target.value}))} placeholder="https://…" required /></div>
              <div><label>Thumbnail URL</label><input value={newPost.thumbUrl} onChange={e=>setNewPost(p=>({...p,thumbUrl:e.target.value}))} placeholder="https://… (optional)" /></div>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <label>Type</label>
                  <select value={newPost.mediaType} onChange={e=>setNewPost(p=>({...p,mediaType:e.target.value}))}>
                    <option value="video">Video</option>
                    <option value="photo">Photo</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label>Access</label>
                  <select value={newPost.access} onChange={e=>setNewPost(p=>({...p,access:e.target.value}))}>
                    <option value="free">Free</option>
                    <option value="subscriber">Subscribers Only</option>
                    <option value="ppv">PPV (pay per view)</option>
                  </select>
                </div>
              </div>
              {newPost.access === 'ppv' && (
                <div><label>PPV Price ($)</label><input type="number" min="1" value={newPost.ppvPrice} onChange={e=>setNewPost(p=>({...p,ppvPrice:e.target.value}))} /></div>
              )}
              {postMsg && <p style={{ color: postMsg.startsWith('✓') ? '#69db7c' : '#e8758a', fontSize: 13 }}>{postMsg}</p>}
              <button className="btn btn-gold" type="submit" disabled={posting}>
                {posting ? <span className="spinner" /> : 'Upload Post'}
              </button>
            </form>
          </div>
        )}

        {/* CONTENT */}
        {tab === 'content' && (
          <div>
            <h3 style={{ marginBottom: 16, fontSize: 15 }}>All Content ({posts.length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {posts.map(p => (
                <div key={p._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <img src={p.thumbUrl} alt={p.title} style={{ width: 80, height: 52, objectFit: 'cover', borderRadius: 6 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{p.title}</div>
                    <div style={{ color: '#a09890', fontSize: 12, marginTop: 3 }}>
                      {p.mediaType} · {p.access}{p.access==='ppv'?` $${p.ppvPrice}`:''} · ❤ {p.likes} · 👁 {p.views}
                    </div>
                  </div>
                  <button className="btn btn-sm" style={{ background: '#2a1212', color: '#e8758a', border: '1px solid #3a1818' }}
                    onClick={() => deletePost(p._id)}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MESSAGES */}
        {tab === 'messages' && (
          <div>
            <h3 style={{ marginBottom: 16, fontSize: 15 }}>Recent Messages</h3>
            {threads.length === 0 ? (
              <p style={{ color: '#a09890' }}>No messages yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 560 }}>
                {threads.map((m, i) => (
                  <div key={i} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>👤</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{m.from}</div>
                      <div style={{ color: '#a09890', fontSize: 13, marginTop: 2 }}>{m.body.slice(0, 60)}{m.body.length > 60 ? '…' : ''}</div>
                    </div>
                    <div style={{ color: '#555', fontSize: 11 }}>{new Date(m.createdAt).toLocaleDateString()}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  statGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14 },
  statCard: { textAlign: 'center', padding: 20 }
};
