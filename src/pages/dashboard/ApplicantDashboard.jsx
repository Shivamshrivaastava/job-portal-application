import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/common/Sidebar';

const SECTIONS = [
  { key: 'Applied',            icon: '📋', accent: '#3b82f6', bg: '#eff6ff', text: '#1d4ed8' },
  { key: 'Shortlisted',        icon: '⭐', accent: '#6366f1', bg: '#eef2ff', text: '#4338ca' },
  { key: 'Interview Scheduled',icon: '📅', accent: '#f59e0b', bg: '#fffbeb', text: '#b45309' },
  { key: 'Rejected',           icon: '✕',  accent: '#ef4444', bg: '#fef2f2', text: '#dc2626' },
  { key: 'Selected',           icon: '🎉', accent: '#10b981', bg: '#ecfdf5', text: '#059669' },
];

function AppCard({ app, section }) {
  return (
    <div style={{
      background: section.bg, border: `1px solid ${section.accent}22`,
      borderRadius: '12px', padding: '16px 18px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <div>
          <h4 style={{ fontWeight: 700, color: '#111827', fontSize: '14px', margin: 0 }}>{app.jobTitle}</h4>
          <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '2px' }}>{app.company}</p>
        </div>
        <span style={{
          fontSize: '11px', padding: '3px 10px', borderRadius: '999px', fontWeight: 600,
          background: section.accent + '20', color: section.text,
        }}>
          {app.status}
        </span>
      </div>
      <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#9ca3af' }}>
        <span>Applied: {new Date(app.appliedAt).toLocaleDateString()}</span>
        <span>·</span>
        <span>Updated: {new Date(app.statusHistory.at(-1).timestamp).toLocaleDateString()}</span>
      </div>
      {app.resumeName && (
        <div style={{ marginTop: '8px', fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span>📄</span> {app.resumeName}
        </div>
      )}
    </div>
  );
}

function NotifPanel({ notifications, currentUser, markNotificationRead }) {
  const mine = notifications.filter(n => n.applicantId === currentUser.id);
  const SCOLOR = {
    Shortlisted: { bg: '#eef2ff', text: '#4338ca' },
    'Interview Scheduled': { bg: '#fffbeb', text: '#b45309' },
    Rejected: { bg: '#fef2f2', text: '#dc2626' },
    Selected: { bg: '#ecfdf5', text: '#059669' },
    Applied: { bg: '#eff6ff', text: '#1d4ed8' },
  };
  if (!mine.length) return (
    <div style={{ textAlign: 'center', padding: '48px 0', color: '#9ca3af' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🔔</div>
      <p style={{ fontWeight: 600, marginBottom: '4px' }}>No notifications yet</p>
      <p style={{ fontSize: '13px' }}>Status updates will appear here</p>
    </div>
  );
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {mine.map(n => {
        const sc = SCOLOR[n.status] || { bg: '#f3f4f6', text: '#374151' };
        return (
          <div key={n.id} onClick={() => markNotificationRead(n.id)} style={{
            display: 'flex', gap: '12px', padding: '14px 16px',
            borderRadius: '12px', cursor: 'pointer', border: '1px solid',
            background: n.read ? '#fff' : '#eef2ff',
            borderColor: n.read ? '#e5e7eb' : '#c7d2fe',
          }}>
            <div style={{ paddingTop: '4px' }}>
              <div style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: n.read ? '#e5e7eb' : '#6366f1',
              }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600, color: '#111827', fontSize: '13px' }}>{n.jobTitle}</span>
                <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '999px', fontWeight: 600, background: sc.bg, color: sc.text }}>
                  {n.status}
                </span>
              </div>
              <p style={{ color: '#6b7280', fontSize: '13px', margin: '0 0 4px' }}>{n.message}</p>
              <p style={{ color: '#9ca3af', fontSize: '11px', margin: 0 }}>
                {new Date(n.timestamp).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ApplicantDashboard() {
  const { currentUser, applications, notifications, markNotificationRead, updateResume, users } = useApp();
  const [activeTab, setActiveTab] = useState('Applied');
  const [showNotifs, setShowNotifs] = useState(false);
  const fileRef = useRef(null);

  const myApps = applications.filter(a => a.applicantId === currentUser.id);
  const myUser = users.find(u => u.id === currentUser.id);
  const unread = notifications.filter(n => n.applicantId === currentUser.id && !n.read).length;
  const activeSection = SECTIONS.find(s => s.key === activeTab) || SECTIONS[0];
  const tabApps = myApps.filter(a => a.status === activeTab);

  const handleResumeUpdate = (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== 'application/pdf') return;
    const reader = new FileReader();
    reader.onload = ev => { file._dataUrl = ev.target.result; updateResume(file); };
    reader.readAsDataURL(file);
  };

  const sidebarItems = [
    ...SECTIONS.map(s => ({
      icon: s.icon, label: s.key,
      active: activeTab === s.key && !showNotifs,
      badge: myApps.filter(a => a.status === s.key).length,
      onClick: () => { setActiveTab(s.key); setShowNotifs(false); },
    })),
    { icon: '🔔', label: 'Notifications', active: showNotifs, onClick: () => setShowNotifs(true) },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Sidebar items={sidebarItems} />

      <main style={{ flex: 1, overflow: 'auto' }}>
        {/* Header */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '18px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#111827', margin: 0 }}>
              Welcome, {currentUser.name} 👋
            </h1>
            <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '2px' }}>Manage your job applications</p>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input ref={fileRef} type="file" accept="application/pdf" onChange={handleResumeUpdate} style={{ display: 'none' }} />
            <button onClick={() => fileRef.current.click()} style={{
              border: '1.5px solid #e5e7eb', background: '#fff', color: '#374151',
              padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
            }}>
              {myUser?.resumeName ? '📄 Update Resume' : '📤 Upload Resume'}
            </button>
            <Link to="/jobs" style={{
              background: '#6366f1', color: '#fff', padding: '8px 18px',
              borderRadius: '8px', textDecoration: 'none', fontSize: '13px', fontWeight: 600,
            }}>
              Find Jobs →
            </Link>
          </div>
        </div>

        <div style={{ padding: '28px 32px' }}>
          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', marginBottom: '24px' }}>
            {SECTIONS.map(s => {
              const count = myApps.filter(a => a.status === s.key).length;
              const isActive = activeTab === s.key && !showNotifs;
              return (
                <button key={s.key} onClick={() => { setActiveTab(s.key); setShowNotifs(false); }} style={{
                  background: isActive ? s.accent : '#fff',
                  border: `2px solid ${isActive ? s.accent : '#e5e7eb'}`,
                  borderRadius: '14px', padding: '16px 12px', textAlign: 'center',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}>
                  <div style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{s.icon}</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: isActive ? '#fff' : s.accent }}>{count}</div>
                  <div style={{ fontSize: '11px', color: isActive ? 'rgba(255,255,255,0.85)' : '#6b7280', marginTop: '2px', fontWeight: 500 }}>
                    {s.key}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Resume banner */}
          {myUser?.resumeName && (
            <div style={{
              background: '#ecfdf5', border: '1px solid #6ee7b7', borderRadius: '12px',
              padding: '12px 16px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px',
            }}>
              <span style={{ fontSize: '1.2rem' }}>📄</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, color: '#065f46', fontSize: '13px', margin: 0 }}>Resume on file</p>
                <p style={{ color: '#10b981', fontSize: '12px', margin: '1px 0 0' }}>{myUser.resumeName}</p>
              </div>
              <button onClick={() => fileRef.current.click()} style={{
                border: '1px solid #6ee7b7', background: '#fff', color: '#059669',
                padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 600, cursor: 'pointer',
              }}>Update</button>
            </div>
          )}

          {/* Content panel */}
          <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
            {showNotifs ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <h2 style={{ fontWeight: 800, color: '#111827', fontSize: '1.1rem', margin: 0 }}>Notifications</h2>
                  {unread > 0 && (
                    <span style={{ background: '#ef4444', color: '#fff', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px' }}>
                      {unread} new
                    </span>
                  )}
                </div>
                <NotifPanel notifications={notifications} currentUser={currentUser} markNotificationRead={markNotificationRead} />
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <span style={{ fontSize: '1.2rem' }}>{activeSection.icon}</span>
                  <h2 style={{ fontWeight: 800, color: '#111827', fontSize: '1.1rem', margin: 0 }}>{activeTab}</h2>
                  <span style={{ fontSize: '12px', padding: '2px 10px', borderRadius: '999px', fontWeight: 600, background: activeSection.bg, color: activeSection.text }}>
                    {tabApps.length}
                  </span>
                </div>
                {tabApps.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '48px 0', color: '#9ca3af' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{activeSection.icon}</div>
                    <p style={{ fontWeight: 600, marginBottom: '4px' }}>No applications in {activeTab}</p>
                    {activeTab === 'Applied' && (
                      <Link to="/jobs" style={{ color: '#6366f1', fontSize: '13px' }}>Browse open positions →</Link>
                    )}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {tabApps.map(app => <AppCard key={app.id} app={app} section={activeSection} />)}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}