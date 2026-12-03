'use client';

import { useRef, useState } from 'react';

function Icon({ name }) {
  const paths = {
    atlas: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2.6 5.4L8 16l2.6-5.4Z"/></>,
    alter: <><path d="M20 13a7 7 0 0 1-7 7H8l-5 2 1.5-5A8 8 0 0 1 11 5"/><path d="m17 2 1.3 3.7L22 7l-3.7 1.3L17 12l-1.3-3.7L12 7l3.7-1.3Z"/></>,
    courses: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    home: <><path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/></>,
    shop: <><path d="M4 9v11h16V9M3 9l2-6h14l2 6M3 9c0 4 5 4 5 0 0 4 8 4 8 0 0 4 5 4 5 0M9 20v-6h6v6"/></>,
    projects: <><path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="M3 11h18"/></>,
    notes: <><rect x="5" y="4" width="15" height="17" rx="2"/><path d="M9 2v4M16 2v4M3 10h4M3 15h4M10 11h6M10 15h4"/></>,
    agent: <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3ZM20 2v4M18 4h4"/></>,
    settings: <><path d="M4 6h3m4 0h9M4 12h9m4 0h3M4 18h5m4 0h7"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="18" r="2"/></>,
    notifications: <><path d="M5 10a7 7 0 0 1 14 0c0 6 2 6 2 7H3c0-1 2-1 2-7ZM9 21h6"/></>,
    profile: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    logout: <><path d="M10 4H5v16h5M14 8l4 4-4 4M9 12h12"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const accountUrl = 'https://dashboard.beyondmarks.ai/account';
const destinations = [
  ['home', 'Home', 'https://beyondmarks.ai/dashboard'],
  ['shop', 'Shop', 'https://dashboard.beyondmarks.ai/dashboard'],
  ['atlas', 'Atlas', '/'],
  ['alter', 'Alter', 'https://alter.beyondmarks.ai/'],
  ['projects', 'Projects', 'https://beyondmarks.ai/dashboard/projects'],
  ['notes', 'Notes', 'https://beyondmarks.ai/dashboard/notes'],
];

export default function WorkspaceSidebar() {
  const dialog = useRef(null);
  const [panel, setPanel] = useState('');
  const [seenUpdates, setSeenUpdates] = useState(false);
  const comingSoon = panel === 'agent';

  function openPanel(name) {
    setPanel(name);
    if (name === 'notifications') setSeenUpdates(true);
    dialog.current.showModal();
  }

  return <>
    <aside className="workspace-rail" aria-label="Workspace sidebar">
      <span className="rail-glow" aria-hidden="true"/>
      <a href="https://beyondmarks.ai/" className="rail-brand" aria-label="Beyond Marks home">b<span>.</span></a>
      <nav className="rail-main" aria-label="Workspace navigation">
        {destinations.map(([icon, label, href], index) =>
          <a key={icon} href={href} className="rail-item" style={{ '--item-order': index }} data-label={label} aria-label={label} aria-current={icon === 'atlas' ? 'page' : undefined}><Icon name={icon}/></a>
        )}
        <button className="rail-item" style={{ '--item-order': 6 }} data-label="AI Agent" aria-label="AI Agent" aria-haspopup="dialog" onClick={() => openPanel('agent')}><Icon name="agent"/></button>
      </nav>
      <nav className="rail-footer" aria-label="Account tools">
        <a href={accountUrl} className="rail-item" data-label="Settings" aria-label="Settings"><Icon name="settings"/></a>
        <button className="rail-item" data-label="Notifications" aria-label="Notifications" aria-haspopup="dialog" onClick={() => openPanel('notifications')}><Icon name="notifications"/>{!seenUpdates && <span className="rail-notification-dot"/>}</button>
        <a href={accountUrl} className="rail-item rail-avatar" data-label="Profile & security" aria-label="Profile & security"><Icon name="profile"/></a>
      </nav>
    </aside>
    <dialog ref={dialog} className={`rail-dialog${comingSoon ? ' rail-coming-soon' : ''}`} aria-labelledby="rail-dialog-title" aria-describedby={comingSoon ? 'rail-soon-description' : undefined} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <button className="rail-dialog-close" aria-label="Close sidebar panel" onClick={() => dialog.current.close()}>×</button>
      {comingSoon ? <>
        <div className="rail-soon-art" aria-hidden="true"><span/><span/><div><Icon name={panel}/></div></div>
        <p className="rail-soon-badge"><span/>Coming soon</p>
        <p className="rail-eyebrow">YOUR AI AGENT</p>
        <h2 id="rail-dialog-title">A little help. A lot of possibility.</h2>
        <p id="rail-soon-description">Your personal learning companion is taking shape. A smarter way to ask questions, explore ideas and keep moving forward.</p>
        <button className="rail-soon-button" onClick={() => dialog.current.close()}>Got it<span aria-hidden="true">↗</span></button>
        <p className="rail-soon-signature">Made for your next step. <span>Beyond Marks.</span></p>
      </> : <><span className="rail-panel-icon"><Icon name={panel || 'notifications'}/></span>
      <p className="rail-eyebrow">BEYOND MARKS WORKSPACE</p>
      <h2 id="rail-dialog-title">Your workspace updates</h2>
      <div className="rail-updates"><article><span className="rail-update-symbol"><Icon name="courses"/></span><div><h3>Your learning path is ready</h3><p>Explore 12 system design sessions and 120 class outlines. Recordings are coming soon.</p></div></article><article><span className="rail-update-symbol"><Icon name="agent"/></span><div><h3>A new learning companion</h3><p>AI Agent is coming soon. A new way to ask, explore and learn.</p></div></article></div></>}
    </dialog>
  </>;
}
