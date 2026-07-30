import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PostCard({ post, showFull = false }) {
  const { user } = useAuth();
  const canView = showFull || post.access === 'free' ||
    (post.access === 'subscriber' && user?.isSubscribed) ||
    user?.role === 'creator';

  const tag = post.access === 'free' ? 'free' : post.access === 'ppv' ? 'ppv' : 'sub';
  const tagLabel = { free: 'Free', ppv: `PPV $${post.ppvPrice}`, sub: 'Subscribers' }[tag];

  return (
    <div style={styles.card}>
      {/* Thumbnail */}
      <div style={styles.thumb}>
        <img
          src={post.thumbUrl || 'https://placehold.co/600x400/1a1a1a/333?text=...'}
          alt={post.title}
          style={{ ...styles.img, filter: canView ? 'none' : 'blur(14px) brightness(.5)' }}
        />
        {!canView && (
          <div style={styles.lockOverlay}>
            <div style={styles.lockIcon}>🔒</div>
            {post.access === 'ppv'
              ? <Link to="/subscribe"><button className="btn btn-gold btn-sm">Unlock PPV — ${post.ppvPrice}</button></Link>
              : <Link to={user ? '/subscribe' : '/register'}><button className="btn btn-gold btn-sm">Subscribe to Unlock</button></Link>
            }
          </div>
        )}
        {post.mediaType === 'video' && canView && (
          <div style={styles.playBadge}>▶</div>
        )}
      </div>

      {/* Info */}
      <div style={styles.info}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <h3 style={styles.title}>{post.title}</h3>
          <span className={`tag tag-${tag === 'sub' ? 'sub' : tag}`}>{tagLabel}</span>
        </div>
        {post.description && <p style={styles.desc}>{post.description}</p>}
        <div style={styles.meta}>
          <span>❤ {post.likes}</span>
          <span>👁 {post.views}</span>
          <span style={{ color: '#555' }}>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: '#161616', border: '1px solid #222', borderRadius: 12, overflow: 'hidden', transition: 'border-color .15s' },
  thumb: { position: 'relative', aspectRatio: '16/10', overflow: 'hidden', background: '#111' },
  img: { width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'filter .2s' },
  lockOverlay: { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 },
  lockIcon: { fontSize: 32 },
  playBadge: { position: 'absolute', top: 10, right: 12, background: 'rgba(0,0,0,.6)', color: '#fff', borderRadius: 6, padding: '3px 8px', fontSize: 13 },
  info: { padding: '14px 16px 16px' },
  title: { fontSize: 14.5, fontWeight: 600, lineHeight: 1.4, flex: 1 },
  desc: { fontSize: 13, color: '#a09890', marginTop: 5 },
  meta: { display: 'flex', gap: 14, fontSize: 12, color: '#666', marginTop: 10 }
};
