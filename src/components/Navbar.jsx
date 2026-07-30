import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoD}>✦</span> Daisy Melanin
        </Link>
        <div style={styles.links}>
          {!user ? (
            <>
              <Link to="/login"><button className="btn btn-ghost btn-sm">Sign In</button></Link>
              <Link to="/register"><button className="btn btn-gold btn-sm">Join Free</button></Link>
            </>
          ) : user.role === 'creator' ? (
            <>
              <Link to="/dashboard"><button className="btn btn-ghost btn-sm">Dashboard</button></Link>
              <button className="btn btn-outline btn-sm" onClick={() => { logout(); nav('/'); }}>Sign Out</button>
            </>
          ) : (
            <>
              {user.isSubscribed
                ? <Link to="/feed"><button className="btn btn-ghost btn-sm">My Feed</button></Link>
                : <Link to="/subscribe"><button className="btn btn-gold btn-sm">Subscribe $30</button></Link>
              }
              <Link to="/chat"><button className="btn btn-ghost btn-sm">💬 Chat</button></Link>
              <button className="btn btn-outline btn-sm" onClick={() => { logout(); nav('/'); }}>Sign Out</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: { position: 'sticky', top: 0, background: 'rgba(13,13,13,.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #1e1e1e', zIndex: 100 },
  inner: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 58 },
  logo: { fontWeight: 800, fontSize: 17, letterSpacing: '-.2px', display: 'flex', alignItems: 'center', gap: 7 },
  logoD: { color: '#d4a843', fontSize: 14 },
  links: { display: 'flex', alignItems: 'center', gap: 8 }
};
