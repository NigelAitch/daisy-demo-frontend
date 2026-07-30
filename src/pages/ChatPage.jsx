import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AVATAR = 'https://cdn77-image.gtflixtv.com/Id1ZhhhWbDK_CbddVVnk-g==,1989961200/9e3de984fb542704899f0394d9b488e69d7f9f9b/sheer/11761/headshot-341f9449d78dc51e6e0057ca636ca903.png?c=1&method=resize&f=jpg&w=149&height=149';

export default function ChatPage() {
  const { user, token, API } = useAuth();
  const nav = useNavigate();
  const [messages, setMessages] = useState([]);
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!user) { nav('/login'); return; }
    if (!user.isSubscribed && user.role !== 'creator') { nav('/subscribe'); return; }
    loadMessages();
    const interval = setInterval(loadMessages, 4000);
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  async function loadMessages() {
    try {
      const r = await fetch(`${API}/users/messages`, { headers: { Authorization: `Bearer ${token}` } });
      if (r.ok) setMessages(await r.json());
    } catch {}
  }

  async function send(e) {
    e.preventDefault();
    if (!body.trim()) return;
    setSending(true); setTyping(true);
    try {
      await fetch(`${API}/users/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ body: body.trim() })
      });
      setBody('');
      await loadMessages();
      setTimeout(async () => { await loadMessages(); setTyping(false); }, 3500);
    } catch { setTyping(false); }
    finally { setSending(false); }
  }

  if (!user) return null;

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <img src={AVATAR} alt="Daisy" style={s.avatar} />
        <div>
          <div style={{ fontWeight: 700 }}>Daisy Melanin</div>
          <div style={{ color: '#69db7c', fontSize: 12 }}>● Online</div>
        </div>
      </div>

      {/* Messages */}
      <div style={s.messages}>
        {messages.length === 0 && (
          <div style={s.empty}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>💬</div>
            <div style={{ fontWeight: 600 }}>Start a conversation with Daisy</div>
            <div style={{ color: '#a09890', fontSize: 13, marginTop: 6 }}>She'll reply shortly 💛</div>
          </div>
        )}
        {messages.map((m, i) => {
          const isMe = user.role === 'creator' ? m.isCreator : !m.isCreator;
          return (
            <div key={i} style={{ ...s.msgWrap, justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
              {!isMe && <img src={AVATAR} alt="D" style={s.msgAvatar} />}
              <div style={{ ...s.bubble, ...(isMe ? s.bubbleMe : s.bubbleThem) }}>
                <div style={{ fontSize: 14 }}>{m.body}</div>
                <div style={s.time}>{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              </div>
            </div>
          );
        })}
        {typing && (
          <div style={{ ...s.msgWrap, justifyContent: 'flex-start' }}>
            <img src={AVATAR} alt="D" style={s.msgAvatar} />
            <div style={{ ...s.bubble, ...s.bubbleThem, padding: '10px 16px' }}>
              <div style={s.typingDots}><span /><span /><span /></div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={send} style={s.inputRow}>
        <input
          value={body} onChange={e => setBody(e.target.value)}
          placeholder="Message Daisy…" style={s.input} disabled={sending}
        />
        <button className="btn btn-gold" type="submit" disabled={sending || !body.trim()}>
          {sending ? <span className="spinner" style={{ width: 18, height: 18 }} /> : '➤'}
        </button>
      </form>

      <style>{`
        @keyframes blink { 0%,80%,100%{opacity:.2} 40%{opacity:1} }
      `}</style>
    </div>
  );
}

const s = {
  page: { display: 'flex', flexDirection: 'column', height: 'calc(100vh - 58px)' },
  header: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', borderBottom: '1px solid #1e1e1e', background: '#161616' },
  avatar: { width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: '2px solid #d4a843' },
  messages: { flex: 1, overflowY: 'auto', padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 700, width: '100%', margin: '0 auto' },
  empty: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#a09890', paddingTop: 60 },
  msgWrap: { display: 'flex', alignItems: 'flex-end', gap: 8 },
  msgAvatar: { width: 30, height: 30, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 },
  bubble: { maxWidth: '72%', padding: '10px 14px', borderRadius: 14 },
  bubbleThem: { background: '#1e1e1e', borderRadius: '14px 14px 14px 4px' },
  bubbleMe: { background: '#2a1f0a', border: '1px solid #3a2e18', borderRadius: '14px 14px 4px 14px' },
  time: { fontSize: 10, color: '#666', marginTop: 4 },
  typingDots: { display: 'flex', gap: 4, '& span': { width: 6, height: 6, borderRadius: '50%', background: '#666', animation: 'blink 1.4s infinite' } },
  inputRow: { display: 'flex', gap: 10, padding: '14px 20px', borderTop: '1px solid #1e1e1e', background: '#161616', maxWidth: 700, margin: '0 auto', alignSelf: 'center', boxSizing: 'border-box', width: '100%' },
  input: { flex: 1, borderRadius: 24, padding: '11px 18px', fontSize: 14 }
};
