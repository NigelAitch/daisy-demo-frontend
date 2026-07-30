import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

export default function FeedPage() {
  const { user, token, API } = useAuth();
  const nav = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!user) { nav('/login'); return; }
    if (!user.isSubscribed && user.role !== 'creator') { nav('/subscribe'); return; }
    fetch(`${API}/posts/feed`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(data => { setPosts(Array.isArray(data) ? data : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [user]);

  const filtered = posts.filter(p =>
    filter === 'all' ? true :
    filter === 'videos' ? p.mediaType === 'video' :
    filter === 'photos' ? p.mediaType === 'photo' : true
  );

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><span className="spinner" /></div>;

  return (
    <div style={{ minHeight: '100vh', padding: '28px 0 60px' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700 }}>Your Feed</h1>
            <p style={{ color: '#a09890', fontSize: 13, marginTop: 3 }}>Full access — {posts.length} pieces of content</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['all', 'videos', 'photos'].map(f => (
              <button key={f} className={`btn btn-sm ${filter===f?'btn-gold':'btn-ghost'}`}
                onClick={() => setFilter(f)} style={{ textTransform: 'capitalize' }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Welcome banner */}
        <div style={s.welcome}>
          <div>
            <div style={{ fontWeight: 700 }}>Welcome to your exclusive access, {user?.username} 💛</div>
            <div style={{ color: '#a09890', fontSize: 13, marginTop: 3 }}>All content is unlocked. Enjoy!</div>
          </div>
          <Link to="/chat"><button className="btn btn-gold btn-sm">💬 Chat with Daisy</button></Link>
        </div>

        <div style={s.grid}>
          {filtered.map(p => <PostCard key={p._id} post={p} showFull={true} />)}
        </div>
      </div>
    </div>
  );
}

const s = {
  welcome: { background: 'linear-gradient(135deg, #1a1510, #1e1a12)', border: '1px solid #3a2e18', borderRadius: 12, padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 24, flexWrap: 'wrap' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }
};
