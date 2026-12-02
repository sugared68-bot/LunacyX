import { useState } from 'react';
import {
  ArrowDownToLine, ArrowUpRight, Bell, ChevronDown, CircleHelp, Compass,
  Cpu, Gamepad2, HardDrive, Play, Plus, Settings2, ShieldCheck, Sparkles,
  UserRound, X,
} from 'lucide-react';

const initialNews = [
  {
    tag: 'GAME UPDATE',
    date: 'OCT 22, 2024',
    title: 'The garden awakens',
    copy: 'A new drop brings fresh ways to explore, build, and make the Overworld your own.',
    image: '🌿',
    tone: 'moss',
  },
  {
    tag: 'COMMUNITY',
    date: 'OCT 18, 2024',
    title: 'Small builds, big ideas',
    copy: 'Meet the builders turning tiny plots into places you’ll want to get lost in.',
    image: '🏡',
    tone: 'amber',
  },
];

const versions = [
  { id: 'release', name: 'Latest release', detail: '1.21.4 · Stable' },
  { id: 'snapshot', name: 'Latest snapshot', detail: 'Snapshots · Experimental' },
];

function BrandMark() {
  return <div className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></div>;
}

function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [selectedVersion, setSelectedVersion] = useState('release');
  const [versionOpen, setVersionOpen] = useState(false);
  const [launchState, setLaunchState] = useState('idle');
  const [profile, setProfile] = useState(() => localStorage.getItem('lunacyx-profile') || 'Player');
  const [profileOpen, setProfileOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const selected = versions.find((version) => version.id === selectedVersion);

  function launch() {
    setLaunchState('starting');
    window.setTimeout(() => setLaunchState('idle'), 2600);
  }

  function saveProfile(event) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('profile')?.toString().trim();
    if (!value) return;
    setProfile(value.slice(0, 16));
    localStorage.setItem('lunacyx-profile', value.slice(0, 16));
    setProfileOpen(false);
    setNotice('Profile saved on this device.');
    window.setTimeout(() => setNotice(''), 2800);
  }

  const navItems = [
    { label: 'Home', icon: Compass },
    { label: 'Installations', icon: Gamepad2 },
    { label: 'Settings', icon: Settings2 },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" onClick={() => setActiveNav('Home')}>
          <BrandMark />
          <span>LUNACY<span className="brand-x">X</span></span>
        </a>
        <div className="nav-caption">LAUNCHER</div>
        <nav className="primary-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${activeNav === label ? 'active' : ''}`} onClick={() => setActiveNav(label)}>
              <Icon size={18} strokeWidth={1.8} /> <span>{label}</span>
              {label === 'Installations' && <span className="nav-count">2</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="account-card">
            <div className="avatar"><UserRound size={17} /></div>
            <div className="account-copy"><strong>{profile}</strong><span>Local profile</span></div>
            <button className="icon-button account-edit" aria-label="Edit profile" onClick={() => setProfileOpen(true)}><Settings2 size={16} /></button>
          </div>
          <div className="sidebar-foot"><span className="online-dot" /> All systems operational</div>
          <span className="version-label">LUNACYX 0.1.0 · PREVIEW</span>
        </div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar">
          <div className="breadcrumb"><span>Launcher</span><span className="crumb-slash">/</span><strong>{activeNav}</strong></div>
          <div className="top-actions">
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotice('You’re all caught up.') }><Bell size={18} /><i /></button>
            <button className="help-button" onClick={() => setNotice('LunacyX is a launcher interface preview.')}><CircleHelp size={17} /><span>Help</span></button>
          </div>
        </header>

        {activeNav === 'Home' ? (
          <div className="page-wrap">
            <section className="welcome-row">
              <div><div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT ADVENTURE STARTS HERE</div><h1>Welcome back, <span>{profile}</span></h1><p className="welcome-subtitle">Your worlds are waiting. Where to today?</p></div>
              <div className="today-pill"><span className="sun-icon">✳</span> A good day to build</div>
            </section>

            <section className="hero-card" aria-label="Play Minecraft">
              <div className="hero-texture" />
              <div className="hero-content">
                <div className="hero-kicker"><span className="live-dot" /> READY WHEN YOU ARE</div>
                <h2>Make something<br /><em>remarkable.</em></h2>
                <p>Pick up where you left off, or start a world<br className="desktop-break" /> that’s entirely your own.</p>
                <div className="hero-controls">
                  <button className="play-button" onClick={launch} disabled={launchState === 'starting'}>
                    {launchState === 'starting' ? <><span className="spinner" /> Getting things ready…</> : <><Play size={16} fill="currentColor" /> Play Minecraft</>}
                  </button>
                  <div className="version-control-wrap">
                    <button className={`version-control ${versionOpen ? 'opened' : ''}`} onClick={() => setVersionOpen(!versionOpen)} aria-expanded={versionOpen}>
                      <span className="version-icon"><Gamepad2 size={16} /></span><span className="version-copy"><strong>{selected.name}</strong><small>{selected.detail}</small></span><ChevronDown size={16} className="version-chevron" />
                    </button>
                    {versionOpen && <div className="version-menu">{versions.map((version) => <button key={version.id} onClick={() => { setSelectedVersion(version.id); setVersionOpen(false); }}><span><strong>{version.name}</strong><small>{version.detail}</small></span>{selectedVersion === version.id && <span className="check-mark">✓</span>}</button>)}</div>}
                  </div>
                </div>
                {launchState === 'starting' && <div className="launch-note">This preview doesn’t launch the game yet.</div>}
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="moon" />
                <div className="pixel-sun" />
                <div className="mountain mountain-back" /><div className="mountain mountain-front" />
                <div className="block-tree tree-one"><i /><b /></div><div className="block-tree tree-two"><i /><b /></div>
                <div className="ground-block" /><div className="tiny-star star-one">✦</div><div className="tiny-star star-two">·</div><div className="tiny-star star-three">✧</div>
              </div>
              <div className="hero-index">01 <span>/</span> 03</div>
            </section>

            <section className="quick-stats" aria-label="Launcher status">
              <div className="stat-item"><div className="stat-icon green"><ShieldCheck size={18} /></div><div><span>GAME SERVICES</span><strong><i className="status-dot" /> All systems go</strong></div></div>
              <div className="stat-divider" />
              <div className="stat-item"><div className="stat-icon blue"><HardDrive size={18} /></div><div><span>GAME DIRECTORY</span><strong>Default location <ArrowUpRight size={13} /></strong></div></div>
              <div className="stat-divider" />
              <div className="stat-item"><div className="stat-icon purple"><Cpu size={18} /></div><div><span>YOUR SETUP</span><strong>Looking good <Sparkles size={13} /></strong></div></div>
              <button className="stat-settings" onClick={() => setActiveNav('Settings')} aria-label="Open settings"><Settings2 size={17} /></button>
            </section>

            <section className="news-section">
              <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> OUT IN THE OVERWORLD</div><h2>Fresh from the block</h2></div><button className="text-link" onClick={() => setNotice('You’re viewing the latest stories.')}>All stories <ArrowUpRight size={15} /></button></div>
              <div className="news-grid">{initialNews.map((item) => <article className={`news-card ${item.tone}`} key={item.title}><div className="news-art"><span className="news-art-emoji">{item.image}</span><div className="news-art-shape" /></div><div className="news-copy"><div className="news-meta"><span>{item.tag}</span><time>{item.date}</time></div><h3>{item.title}</h3><p>{item.copy}</p><button className="read-link" onClick={() => setNotice('News links will be available in a future release.')}>Read story <ArrowUpRight size={14} /></button></div></article>)}</div>
            </section>
            <footer className="disclaimer"><span><ShieldCheck size={14} /> Unofficial community project. Not affiliated with Mojang or Microsoft.</span><span>Built for your next big idea <span className="footer-spark">✦</span></span></footer>
          </div>
        ) : (
          <div className="page-wrap secondary-page"><div className="eyebrow"><span className="eyebrow-line" /> LUNACYX LAUNCHER</div><h1>{activeNav}</h1><p className="welcome-subtitle">{activeNav === 'Installations' ? 'Keep your game versions and profiles organized.' : 'Make LunacyX feel like your own.'}</p><div className="placeholder-card"><div className="placeholder-icon">{activeNav === 'Installations' ? <Gamepad2 /> : <Settings2 />}</div><div><h2>{activeNav === 'Installations' ? 'Your installations' : 'Launcher preferences'}</h2><p>{activeNav === 'Installations' ? 'Installation management is coming soon. Your selected version is ready on the Home screen.' : 'More ways to customize your launcher are on the way.'}</p></div><button className="outline-button" onClick={() => setActiveNav('Home')}>Back to home <ArrowUpRight size={15} /></button></div></div>
        )}
      </main>

      {profileOpen && <div className="modal-backdrop" onClick={() => setProfileOpen(false)}><form className="profile-modal" onSubmit={saveProfile} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close icon-button" aria-label="Close" onClick={() => setProfileOpen(false)}><X size={18} /></button><div className="modal-icon"><UserRound size={21} /></div><div className="eyebrow"><span className="eyebrow-line" /> YOUR LOCAL PROFILE</div><h2>Who’s playing?</h2><p>This name is saved only in your browser.</p><label htmlFor="profile-name">PLAYER NAME</label><input id="profile-name" name="profile" defaultValue={profile} maxLength={16} autoFocus /><button className="play-button modal-submit" type="submit">Save profile <ArrowDownToLine size={16} /></button></form></div>}
      {notice && <div className="toast"><span className="toast-check">✓</span>{notice}<button className="icon-button" onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
    </div>
  );
}

export default App;
