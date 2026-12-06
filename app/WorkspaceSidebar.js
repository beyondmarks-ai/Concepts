'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { workspaceSignInUrl } from '../atlas/navigation';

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
const menuUrl = '/api/workspace-menu';
const destinations = [
  ['home', 'Home', 'https://beyondmarks.ai/dashboard'],
  ['shop', 'Shop', 'https://dashboard.beyondmarks.ai/dashboard'],
  ['atlas', 'Atlas', '/#/canvas/new'],
  ['alter', 'Alter', 'https://alter.beyondmarks.ai/'],
];

function initials(name) {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(word => Array.from(word)[0]).join('').toLocaleUpperCase();
}

export default function WorkspaceSidebar() {
  const dialog = useRef(null);
  const request = useRef(null);
  const identity = useRef(null);
  const [state, setState] = useState(null);
  const [panel, setPanel] = useState(null);
  const [busy, setBusy] = useState(null);
  const [updateError, setUpdateError] = useState('');

  const refresh = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    try {
      const response = await fetch(menuUrl, { cache: 'no-store', signal: controller.signal });
      const next = response.status === 401 ? 'guest' : response.ok ? await response.json() : 'unavailable';
      if (controller.signal.aborted) return;
      const id = next?.profile?.id ?? null;
      if (identity.current !== id) {
        identity.current = id;
        dialog.current?.close();
        setPanel(null);
        setUpdateError('');
      }
      setState(next);
    } catch {
      if (controller.signal.aborted) return;
      identity.current = null;
      dialog.current?.close();
      setPanel(null);
      setState('unavailable');
    }
  }, []);

  useEffect(() => {
    refresh();
    const onFocus = () => refresh();
    const onVisible = () => { if (!document.hidden) refresh(); };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      request.current?.abort();
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refresh]);

  useEffect(() => {
    if (panel && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [panel]);

  const profile = state?.profile;
  const notifications = state?.notifications;
  const unread = notifications?.filter(item => !item.read).length || 0;

  async function markRead(id) {
    if (busy) return;
    const owner = identity.current;
    setBusy(id);
    setUpdateError('');
    request.current?.abort();
    try {
      const response = await fetch(`${menuUrl}?id=${encodeURIComponent(id)}`, { method: 'POST' });
      if (response.status === 401) { await refresh(); return; }
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (identity.current === owner) setState(current => ({ ...current, notifications: result.notifications }));
    } catch {
      if (identity.current === owner) setUpdateError('Could not mark this notification as read. Try again.');
    } finally { setBusy(null); }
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
        {profile ? <>
          <a href={accountUrl} className="rail-item" data-label="Settings" aria-label="Settings"><Icon name="settings"/></a>
          <button className="rail-item" data-label="Notifications" aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'} aria-haspopup="dialog" onClick={() => { setPanel('notifications'); setUpdateError(''); refresh(); }}><Icon name="notifications"/>{unread > 0 && <span className="rail-notification-dot" aria-hidden="true"/>}</button>
          <button className="rail-item rail-avatar" data-label={profile.name || 'Profile & security'} aria-label={profile.name ? `Profile & security for ${profile.name}` : 'Profile & security'} aria-haspopup="dialog" onClick={() => setPanel('profile')}>
            {profile.name ? <span aria-hidden="true">{initials(profile.name)}</span> : <Icon name="profile"/>}
          </button>
        </> : state === 'guest' ?
          <a href={workspaceSignInUrl(window.location.hash)} className="rail-item rail-avatar" data-label="Sign in" aria-label="Sign in to Beyond Marks"><Icon name="profile"/></a>
        : state === 'unavailable' ?
          <button type="button" className="rail-item rail-avatar" data-label="Retry account" aria-label="Retry loading account" onClick={refresh}><Icon name="profile"/></button>
        : <span className="rail-account-loading" role="status" aria-label="Loading Workspace account"/>}
      </nav>
    </aside>
    {profile && <dialog ref={dialog} className="rail-dialog" aria-labelledby="rail-dialog-title" onClose={() => setPanel(null)} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <button type="button" className="rail-dialog-close" aria-label="Close sidebar panel" onClick={() => dialog.current.close()}>×</button>
      {panel === 'profile' ? <>
        <span className="rail-panel-icon"><Icon name="profile"/></span>
        <h2 id="rail-dialog-title">Profile &amp; security</h2>
        {profile.name && <strong className="rail-account-name">{profile.name}</strong>}
        {profile.email && <p className="rail-account-detail">{profile.email}</p>}
        {profile.phone && <p className="rail-account-detail">{profile.phone}</p>}
        <a className="rail-account-link" href={accountUrl}>Manage account</a>
      </> : <>
        <span className="rail-panel-icon"><Icon name="notifications"/></span>
        <h2 id="rail-dialog-title">Notifications</h2>
        {notifications === null ? <p role="status">Notifications are currently unavailable.</p> : notifications?.length === 0 ? <p>No notifications yet.</p> : <div className="rail-updates">
          {notifications?.map(item => <article key={item.id}>
            <div><h3>{item.title}</h3><p>{item.message}</p>{!item.read && <button type="button" className="rail-read" aria-label={`Mark ${item.title} as read`} disabled={Boolean(busy)} onClick={() => markRead(item.id)}>Mark as read</button>}</div>
          </article>)}
        </div>}
        {updateError && <p role="alert">{updateError}</p>}
      </>}
    </dialog>}
  </>;
}
