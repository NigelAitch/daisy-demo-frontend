import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';

const BANNER = 'https://cdn77-image.gtflixtv.com/Iz42GXUz9MZS0tHzSn09jQ==,1989961200/6112c77fabb807d8fd950775fd31316a8dc061f4/sheer/11761/posters/poster_1764151244_bb0e1b1a2f15794085929c1ad18767ed.png?c=1&method=resize&f=jpg&w=1000&height=200';
const AVATAR = 'https://cdn77-image.gtflixtv.com/Id1ZhhhWbDK_CbddVVnk-g==,1989961200/9e3de984fb542704899f0394d9b488e69d7f9f9b/sheer/11761/headshot-341f9449d78dc51e6e0057ca636ca903.png?c=1&method=resize&f=jpg&w=149&height=149';

export default function ProfilePage() {
  const { user, token, API } = useAuth();
  const nav = useNavigate();
  const [posts, setPosts] = useState([]);
  const [tipAmount, setTipAmount] = useState('');
  const [tipSent, setTipSent] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch(`${API}/posts/profile`)
      .then(r => r.json()).then(setPosts).catch(() => {});
  }, []);

  const filtered = posts.filter(p =>
    filter === 'all' ? true :
    filter === 'videos' ? p.mediaType === 'video' :
    filter === 'photos' ? p.mediaType === 'photo' : true
  );

  async function sendTip() {
    if (!user) { nav('/register'); return; }
    if (!tipAmount || isNaN(tipAmount) || +tipAmount <= 0) return;
    await fetch(`${API}/payments/tip`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ amount: +tipAmount })
    });
    setTipSent(true);
    setTimeout(() => { setTipSent(false); setTipOpen(false); setTipAmount(''); }, 2500);
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Banner */}
      <div style={s.bannerWrap}>
        <img src={BANNER} alt="banner" style={s.banner} />
        <div style={s.bannerGrad} />
      </div>

      {/* Profile header */}
      <div className="container">
        <div style={s.header}>
          <img src={AVATAR} alt="Daisy Melanin" style={s.avatar} />
          <div style={s.headerInfo}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <h1 style={s.name}>Daisy Melanin</h1>
              <span style={s.handle}>@daisymelanin00</span>
            </div>
            <p style={s.bio}>
              Welcome to my official page 💛 Subscribe to chat with me directly and access all my exclusive content, or place a custom order 😘
            </p>
            <div style={s.stats}>
              <div style={s.stat}><strong>21.9K</strong><span>Followers</span></div>
              <div style={s.stat}><strong>{posts.filter(p=>p.mediaType==='video').length || 170}</strong><span>Videos</span></div>
              <div style={s.stat}><strong>{posts.filter(p=>p.mediaType==='photo').length || 35}</strong><span>Photos</span></div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={s.actions}>
          {user?.isSubscribed ? (
            <>
              <Link to="/feed"><button className="btn btn-gold btn-lg">✓ Subscribed — View Feed</button></Link>
              <Link to="/chat"><button className="btn btn-outline">💬 Message Daisy</button></Link>
            </>
          ) : (
            <>
              <Link to={user ? '/subscribe' : '/register'}>
                <button className="btn btn-gold btn-lg">Subscribe from $30/month</button>
              </Link>
              <Link to="/chat">
                <button className="btn btn-outline" onClick={e => { if (!user) { e.preventDefault(); nav('/register'); } }}>
                  💬 Chat
                </button>
              </Link>
            </>
          )}
          <button className="btn btn-outline" onClick={() => { if (!user) nav('/register'); else setTipOpen(o=>!o); }}>
            💛 Send Tip
          </button>
          <Link to="/custom-order">
            <button className="btn btn-ghost">📝 Custom Order</button>
          </Link>
        </div>

        {/* Tip modal */}
        {tipOpen && (
          <div style={s.tipBox}>
            {tipSent ? (
              <p style={{ color: '#69db7c', fontWeight: 600 }}>💛 Tip sent! Thank you!</p>
            ) : (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ color: '#a09890', fontSize: 13 }}>Amount ($)</span>
                {[5, 10, 20, 50].map(a => (
                  <button key={a} className={`btn btn-sm ${tipAmount==a?'btn-gold':'btn-ghost'}`} onClick={() => setTipAmount(String(a))}>
                    ${a}
                  </button>
                ))}
                <input value={tipAmount} onChange={e=>setTipAmount(e.target.value)} placeholder="Custom" style={{ width: 80 }} />
                <button className="btn btn-gold btn-sm" onClick={sendTip}>Send Tip</button>
              </div>
            )}
          </div>
        )}

        {/* Sub promo */}
        {!user?.isSubscribed && (
          <div style={s.promo}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>🔥 Full Access from $30/month</div>
              <div style={{ color: '#a09890', fontSize: 13, marginTop: 4 }}>
                {posts.filter(p=>p.mediaType==='video').length || 170} videos · {posts.filter(p=>p.mediaType==='photo').length || 35} photos · Direct chat with Daisy · Custom orders
              </div>
            </div>
            <Link to={user ? '/subscribe' : '/register'}>
              <button className="btn btn-gold">Subscribe Now</button>
            </Link>
          </div>
        )}

        {/* Filter tabs */}
        <div style={s.tabs}>
          {['all', 'videos', 'photos'].map(f => (
            <button key={f} className={`btn btn-sm ${filter===f?'btn-gold':'btn-ghost'}`}
              onClick={() => setFilter(f)} style={{ textTransform: 'capitalize' }}>
              {f}
            </button>
          ))}
        </div>

        {/* Content grid */}
        <div style={s.grid}>
          {filtered.map(p => <PostCard key={p._id} post={p} />)}
        </div>

        <div style={{ height: 60 }} />
      </div>
    </div>
  );
}

const s = {
  bannerWrap: { position: 'relative', height: 220, overflow: 'hidden' },
  banner: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' },
  bannerGrad: { position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, #0d0d0d 100%)' },
  header: { display: 'flex', gap: 24, marginTop: -60, position: 'relative', alignItems: 'flex-end', flexWrap: 'wrap', paddingBottom: 20 },
  avatar: { width: 110, height: 110, borderRadius: '50%', border: '3px solid #d4a843', objectFit: 'cover', flexShrink: 0 },
  headerInfo: { flex: 1, minWidth: 200, paddingBottom: 4 },
  name: { fontSize: 24, fontWeight: 800, lineHeight: 1.2 },
  handle: { color: '#a09890', fontSize: 13 },
  bio: { color: '#c0b8b0', fontSize: 14, marginTop: 8, lineHeight: 1.6, maxWidth: 480 },
  stats: { display: 'flex', gap: 28, marginTop: 14 },
  stat: { display: 'flex', flexDirection: 'column', gap: 2, fontSize: 13, color: '#a09890', '& strong': { color: '#f0ece4', fontSize: 16 } },
  actions: { display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', paddingBottom: 20 },
  tipBox: { background: '#161616', border: '1px solid #2a2a2a', borderRadius: 10, padding: '14px 18px', marginBottom: 16 },
  promo: { background: 'linear-gradient(135deg, #1a1510, #1e1a12)', border: '1px solid #3a2e18', borderRadius: 12, padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 24, flexWrap: 'wrap' },
  tabs: { display: 'flex', gap: 8, marginBottom: 20 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }
};
