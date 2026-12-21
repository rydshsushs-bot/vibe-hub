import React, { useState } from 'react';
import {
  MessageCircle,
  Film,
  PlaySquare,
  Shield,
  Search,
  Lock,
  Send,
  Phone,
  Video,
  Heart,
  MessageSquare,
  Share2,
  ChevronUp,
  ChevronDown,
  Music2,
  EyeOff,
  Timer,
  KeyRound,
  CheckCircle2,
  X,
  ThumbsUp,
  Sparkles,
} from 'lucide-react';
import {
  INITIAL_CHATS,
  INITIAL_REELS,
  INITIAL_VIDEOS,
  INITIAL_PRIVACY,
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('chats');
  const [searchQuery, setSearchQuery] = useState('');

  // Chats state
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [chatFilter, setChatFilter] = useState('all');
  const [selectedChatId, setSelectedChatId] = useState(INITIAL_CHATS[0].id);
  const [messageInput, setMessageInput] = useState('');

  // Reels state
  const [reels, setReels] = useState(INITIAL_REELS);
  const [currentReelIdx, setCurrentReelIdx] = useState(0);

  // Videos state
  const [videos] = useState(INITIAL_VIDEOS);
  const [videoCategory, setVideoCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);
  const [likedVideos, setLikedVideos] = useState({});
  const [subscribedChannels, setSubscribedChannels] = useState({});

  // Privacy state
  const [privacy, setPrivacy] = useState(INITIAL_PRIVACY);

  // Toast feedback
  const [toast, setToast] = useState('');
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  // Filtered chats
  const filteredChats = chats.filter((c) => {
    const matchesFilter = chatFilter === 'all' || c.type === chatFilter;
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const activeChat = chats.find((c) => c.id === selectedChatId) || chats[0];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text: messageInput.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id ? { ...c, messages: [...c.messages, newMsg] } : c
      )
    );
    setMessageInput('');
  };

  // Reel handlers
  const currentReel = reels[currentReelIdx];
  const toggleReelLike = (id) => {
    setReels((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 }
          : r
      )
    );
  };
  const toggleReelFollow = (id) => {
    setReels((prev) =>
      prev.map((r) => (r.id === id ? { ...r, following: !r.following } : r))
    );
  };

  // Filtered videos
  const categories = ['All', 'Coding', 'Tech', 'Music', 'Gaming'];
  const filteredVideos = videos.filter((v) => {
    const matchesCat = videoCategory === 'All' || v.category === videoCategory;
    const matchesSearch =
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.channel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const totalUnread = chats.reduce((acc, c) => acc + c.unread, 0);

  return (
    <div className="app-shell">
      {/* Left Navigation Rail */}
      <nav className="nav-rail" aria-label="Primary Navigation">
        <div className="brand-logo" title="VibeHub">
          VH
        </div>

        <button
          id="nav-chats"
          className={`nav-item ${activeTab === 'chats' ? 'active' : ''}`}
          onClick={() => setActiveTab('chats')}
        >
          <MessageCircle size={22} />
          <span>Chats</span>
          {totalUnread > 0 && <span className="nav-badge">{totalUnread}</span>}
        </button>

        <button
          id="nav-reels"
          className={`nav-item reels ${activeTab === 'reels' ? 'active' : ''}`}
          onClick={() => setActiveTab('reels')}
        >
          <Film size={22} />
          <span>Reels</span>
        </button>

        <button
          id="nav-videos"
          className={`nav-item videos ${activeTab === 'videos' ? 'active' : ''}`}
          onClick={() => setActiveTab('videos')}
        >
          <PlaySquare size={22} />
          <span>Videos</span>
        </button>

        <button
          id="nav-privacy"
          className={`nav-item privacy ${activeTab === 'privacy' ? 'active' : ''}`}
          onClick={() => setActiveTab('privacy')}
        >
          <Shield size={22} />
          <span>Privacy</span>
        </button>

        <div className="nav-spacer" />

        <button
          className="nav-item"
          title="Vibe Coder Stack Ready"
          onClick={() => showToast('Step 1: Frontend with Mock Data active!')}
        >
          <Sparkles size={20} />
          <span>Stack</span>
        </button>
      </nav>

      {/* Main Workspace */}
      <div className="main-workspace">
        {/* Top Bar */}
        <header className="top-bar">
          <div className="top-bar-title">
            <h1>
              {activeTab === 'chats' && 'VibeHub Chats'}
              {activeTab === 'reels' && 'Reels'}
              {activeTab === 'videos' && 'Videos'}
              {activeTab === 'privacy' && 'Privacy & Security Vault'}
            </h1>
            {privacy.ghostMode && (
              <span className="status-pill">
                <EyeOff size={13} />
                Ghost Mode On
              </span>
            )}
          </div>

          <div className="top-bar-actions">
            <div className="search-box">
              <Search size={15} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Search chats, videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              className="icon-btn"
              title="Privacy Vault"
              onClick={() => setActiveTab('privacy')}
            >
              <Lock size={17} />
            </button>
          </div>
        </header>

        {/* View Container */}
        <main className="view-container">
          {/* 1. CHATS VIEW (WhatsApp + Telegram) */}
          {activeTab === 'chats' && (
            <>
              <aside className="chat-sidebar">
                <div className="chat-filter-tabs">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'direct', label: 'Direct' },
                    { id: 'secret', label: 'Secret' },
                    { id: 'channel', label: 'Channels' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      className={`filter-pill ${chatFilter === tab.id ? 'active' : ''}`}
                      onClick={() => setChatFilter(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="chat-list">
                  {filteredChats.map((chat) => (
                    <div
                      key={chat.id}
                      className={`chat-item ${chat.id === activeChat.id ? 'active' : ''}`}
                      onClick={() => setSelectedChatId(chat.id)}
                    >
                      <div className="avatar-wrap">
                        <img src={chat.avatar} alt={chat.name} className="avatar" />
                        {chat.online && <span className="online-dot" />}
                      </div>
                      <div className="chat-meta">
                        <div className="chat-meta-top">
                          <span className="chat-name">
                            {chat.isSecret && <Lock size={13} color="var(--accent-sky)" />}
                            {chat.name}
                          </span>
                          <span className="chat-time">
                            {chat.messages[chat.messages.length - 1]?.time}
                          </span>
                        </div>
                        <div className="chat-preview">
                          {chat.messages[chat.messages.length - 1]?.text}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </aside>

              <section className="chat-thread">
                <div className="chat-thread-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={activeChat.avatar} alt={activeChat.name} className="avatar" />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 6 }}>
                        {activeChat.name}
                        {activeChat.isSecret && (
                          <span className="status-pill" style={{ fontSize: 11, padding: '2px 8px' }}>
                            <Timer size={12} /> {activeChat.destructTimer}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {activeChat.lastSeen}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className="icon-btn"
                      title="Voice Call"
                      onClick={() => showToast(`Calling ${activeChat.name}...`)}
                    >
                      <Phone size={17} />
                    </button>
                    <button
                      className="icon-btn"
                      title="Video Call"
                      onClick={() => showToast(`Starting encrypted video call...`)}
                    >
                      <Video size={17} />
                    </button>
                  </div>
                </div>

                <div className="chat-messages">
                  <div className="e2e-banner">
                    <Lock size={12} color="var(--accent-emerald)" />
                    {activeChat.isSecret
                      ? `Telegram-grade Secret Chat • Self-destructs in ${activeChat.destructTimer}`
                      : 'Messages are end-to-end encrypted'}
                  </div>

                  {activeChat.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`msg-bubble ${msg.sender === 'me' ? 'outgoing' : 'incoming'}`}
                    >
                      <div>{msg.text}</div>
                      <div className="msg-time">{msg.time}</div>
                    </div>
                  ))}
                </div>

                <form className="chat-input-bar" onSubmit={handleSendMessage}>
                  <input
                    type="text"
                    placeholder={
                      activeChat.type === 'channel'
                        ? 'Broadcast to channel...'
                        : 'Type a message...'
                    }
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                  />
                  <button type="submit" className="send-btn" aria-label="Send message">
                    <Send size={17} />
                  </button>
                </form>
              </section>
            </>
          )}

          {/* 2. REELS VIEW (Instagram) */}
          {activeTab === 'reels' && (
            <div className="reels-wrapper">
              <div className="reel-card">
                <img
                  src={currentReel.image}
                  alt={currentReel.caption}
                  className="reel-media"
                />
                <div className="reel-overlay">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>Reels</span>
                    <span className="status-pill" style={{ background: 'rgba(0,0,0,0.5)', color: '#fff' }}>
                      {currentReelIdx + 1} / {reels.length}
                    </span>
                  </div>

                  <div className="reel-bottom">
                    <div className="reel-info">
                      <div className="reel-creator">
                        <img src={currentReel.avatar} alt={currentReel.creator} />
                        <span style={{ fontWeight: 600, fontSize: 14 }}>{currentReel.creator}</span>
                        <button
                          className={`follow-btn ${currentReel.following ? 'following' : ''}`}
                          onClick={() => toggleReelFollow(currentReel.id)}
                        >
                          {currentReel.following ? 'Following' : 'Follow'}
                        </button>
                      </div>
                      <p className="reel-caption">{currentReel.caption}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 12, opacity: 0.9 }}>
                        <Music2 size={13} />
                        <span>{currentReel.audio}</span>
                      </div>
                    </div>

                    <div className="reel-actions">
                      <button
                        className="reel-action-btn"
                        onClick={() => toggleReelLike(currentReel.id)}
                      >
                        <Heart
                          size={26}
                          fill={currentReel.liked ? '#f43f5e' : 'none'}
                          color={currentReel.liked ? '#f43f5e' : '#fff'}
                        />
                        <span>{currentReel.likes}</span>
                      </button>

                      <button
                        className="reel-action-btn"
                        onClick={() => showToast('Comments drawer coming in Step 2!')}
                      >
                        <MessageSquare size={25} />
                        <span>{currentReel.comments}</span>
                      </button>

                      <button
                        className="reel-action-btn"
                        onClick={() => showToast('Reel link copied!')}
                      >
                        <Share2 size={24} />
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="reel-nav-controls">
                <button
                  className="icon-btn"
                  disabled={currentReelIdx === 0}
                  onClick={() => setCurrentReelIdx((i) => Math.max(0, i - 1))}
                  title="Previous Reel"
                >
                  <ChevronUp size={20} />
                </button>
                <button
                  className="icon-btn"
                  disabled={currentReelIdx === reels.length - 1}
                  onClick={() => setCurrentReelIdx((i) => Math.min(reels.length - 1, i + 1))}
                  title="Next Reel"
                >
                  <ChevronDown size={20} />
                </button>
              </div>
            </div>
          )}

          {/* 3. VIDEOS VIEW (YouTube) */}
          {activeTab === 'videos' && (
            <div className="videos-wrapper">
              <div className="category-bar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`filter-pill ${videoCategory === cat ? 'active' : ''}`}
                    style={
                      videoCategory === cat
                        ? { background: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }
                        : {}
                    }
                    onClick={() => setVideoCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="video-grid">
                {filteredVideos.map((vid) => (
                  <div
                    key={vid.id}
                    className="video-card"
                    onClick={() => setActiveVideo(vid)}
                  >
                    <div className="video-thumb-wrap">
                      <img src={vid.thumbnail} alt={vid.title} className="video-thumb" />
                      <span className="video-duration">{vid.duration}</span>
                    </div>
                    <div className="video-card-body">
                      <img src={vid.avatar} alt={vid.channel} className="avatar" style={{ width: 36, height: 36 }} />
                      <div>
                        <div className="video-card-title">{vid.title}</div>
                        <div className="video-card-meta">
                          {vid.channel} • {vid.views} • {vid.uploaded}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. PRIVACY VAULT VIEW (Telegram) */}
          {activeTab === 'privacy' && (
            <div className="privacy-wrapper">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>
                Telegram-Grade Privacy & Security
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
                Control your visibility, secret chat timers, and account protection.
              </p>

              <div className="privacy-grid">
                <div className="privacy-card">
                  <div className="privacy-card-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <EyeOff size={20} color="var(--accent-sky)" />
                      <strong>Ghost Mode</strong>
                    </div>
                    <button
                      className={`toggle-switch ${privacy.ghostMode ? 'on' : ''}`}
                      onClick={() =>
                        setPrivacy((p) => ({ ...p, ghostMode: !p.ghostMode }))
                      }
                    >
                      <span className="toggle-knob" />
                    </button>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    Read messages and watch Reels without sending read receipts or appearing online.
                  </p>
                </div>

                <div className="privacy-card">
                  <div className="privacy-card-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Shield size={20} color="var(--accent-emerald)" />
                      <strong>Screenshot Protection</strong>
                    </div>
                    <button
                      className={`toggle-switch ${privacy.screenshotProtection ? 'on' : ''}`}
                      onClick={() =>
                        setPrivacy((p) => ({
                          ...p,
                          screenshotProtection: !p.screenshotProtection,
                        }))
                      }
                    >
                      <span className="toggle-knob" />
                    </button>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    Block screenshots in Secret Chats and notify if someone attempts screen capture.
                  </p>
                </div>

                <div className="privacy-card">
                  <div className="privacy-card-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <KeyRound size={20} color="var(--accent-amber)" />
                      <strong>Two-Factor Auth (2FA)</strong>
                    </div>
                    <button
                      className={`toggle-switch ${privacy.twoFactorAuth ? 'on' : ''}`}
                      onClick={() =>
                        setPrivacy((p) => ({ ...p, twoFactorAuth: !p.twoFactorAuth }))
                      }
                    >
                      <span className="toggle-knob" />
                    </button>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    Require an extra cloud password when logging in from a new device.
                  </p>
                </div>

                <div className="privacy-card">
                  <div className="privacy-card-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Timer size={20} color="var(--accent-rose)" />
                      <strong>Default Self-Destruct</strong>
                    </div>
                    <select
                      value={privacy.selfDestructDefault}
                      onChange={(e) =>
                        setPrivacy((p) => ({ ...p, selfDestructDefault: e.target.value }))
                      }
                      style={{
                        background: 'var(--bg-tertiary)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: 8,
                        padding: '4px 8px',
                        fontSize: 13,
                      }}
                    >
                      <option value="10s">10 sec</option>
                      <option value="30s">30 sec</option>
                      <option value="1m">1 min</option>
                      <option value="1h">1 hour</option>
                    </select>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    Automatically delete Secret Chat messages after they are read.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div className="modal-backdrop" onClick={() => setActiveVideo(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: 17 }}>{activeVideo.title}</h3>
              <button className="icon-btn" onClick={() => setActiveVideo(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="video-thumb-wrap" style={{ borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}>
              <img src={activeVideo.thumbnail} alt={activeVideo.title} className="video-thumb" />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    padding: '12px 22px',
                    borderRadius: 999,
                    background: 'var(--accent-amber)',
                    color: '#111',
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  ▶ Playing Preview ({activeVideo.duration})
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <img src={activeVideo.avatar} alt={activeVideo.channel} className="avatar" />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{activeVideo.channel}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {activeVideo.views} • {activeVideo.uploaded}
                  </div>
                </div>
                <button
                  className="filter-pill active"
                  style={{
                    marginLeft: 8,
                    background: subscribedChannels[activeVideo.channel]
                      ? 'var(--bg-tertiary)'
                      : 'var(--accent-rose)',
                    color: '#fff',
                  }}
                  onClick={() =>
                    setSubscribedChannels((s) => ({
                      ...s,
                      [activeVideo.channel]: !s[activeVideo.channel],
                    }))
                  }
                >
                  {subscribedChannels[activeVideo.channel] ? 'Subscribed' : 'Subscribe'}
                </button>
              </div>

              <button
                className="filter-pill"
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                onClick={() =>
                  setLikedVideos((l) => ({ ...l, [activeVideo.id]: !l[activeVideo.id] }))
                }
              >
                <ThumbsUp
                  size={15}
                  color={likedVideos[activeVideo.id] ? 'var(--accent-amber)' : 'currentColor'}
                />
                {activeVideo.likes + (likedVideos[activeVideo.id] ? 1 : 0)}
              </button>
            </div>

            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {activeVideo.description}
            </p>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-strong)',
            padding: '10px 16px',
            borderRadius: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 13,
            fontWeight: 500,
            zIndex: 100,
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <CheckCircle2 size={16} color="var(--accent-emerald)" />
          {toast}
        </div>
      )}
    </div>
  );
}
