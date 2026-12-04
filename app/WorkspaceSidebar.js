'use client';

import { useRef, useState } from 'react';

function Icon({ name }) {
  const paths = {
    atlas: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2.6 5.4L8 16l2.6-5.4Z"/></>,
    alter: <><path d="M20 13a7 7 0 0 1-7 7H8l-5 2 1.5-5A8 8 0 0 1 11 5"/><path d="m17 2 1.3 3.7L22 7l-3.7 1.3L17 12l-1.3-3.7L12 7l3.7-1.3Z"/></>,
    courses: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    home: <><path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/></>,
    shop: <><path d="M4 9v11h16V9M3 9l2-6h14l2 6M3 9c0 4 5 4 5 0 0 4 8 4 8 0 0 4 5 4 5 0M9 20v-6h6v6"/></>,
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
];

export default function WorkspaceSidebar() {
  const dialog = useRef(null);
  const [seenUpdates, setSeenUpdates] = useState(false);

  function openNotifications() {
    setSeenUpdates(true);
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
      </nav>
      <nav className="rail-footer" aria-label="Account tools">
        <a href={accountUrl} className="rail-item" data-label="Settings" aria-label="Settings"><Icon name="settings"/></a>
        <button className="rail-item" data-label="Notifications" aria-label="Notifications" aria-haspopup="dialog" onClick={openNotifications}><Icon name="notifications"/>{!seenUpdates && <span className="rail-notification-dot"/>}</button>
        <a href={accountUrl} className="rail-item rail-avatar" data-label="Profile & security" aria-label="Profile & security"><Icon name="profile"/></a>
      </nav>
    </aside>
    <dialog ref={dialog} className="rail-dialog" aria-labelledby="rail-dialog-title" onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <button className="rail-dialog-close" aria-label="Close sidebar panel" onClick={() => dialog.current.close()}>×</button>
      <span className="rail-panel-icon"><Icon name="notifications"/></span>
      <p className="rail-eyebrow">BEYOND MARKS WORKSPACE</p>
      <h2 id="rail-dialog-title">Your workspace updates</h2>
      <div className="rail-updates"><article><span className="rail-update-symbol"><Icon name="courses"/></span><div><h3>Your learning path is ready</h3><p>Explore 12 system design sessions and 120 class outlines. Recordings are coming soon.</p></div></article><article><span className="rail-update-symbol"><Icon name="agent"/></span><div><h3>A new learning companion</h3><p>AI Agent is coming soon. A new way to ask, explore and learn.</p></div></article></div>
    </dialog>
  </>;
}
