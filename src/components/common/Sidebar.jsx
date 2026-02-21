import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function Sidebar({ items }) {
  const { currentUser, logout, notifications } = useApp();
  const navigate = useNavigate();
  const unread = notifications.filter(n => n.applicantId === currentUser?.id && !n.read).length;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <aside style={{
      width: '240px', flexShrink: 0, background: '#0f172a',
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid #1e293b' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px', height: '32px', background: '#6366f1', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '12px', fontWeight: 900, color: '#fff',
          }}>JP</div>
          <span style={{ fontWeight: 800, color: '#fff', fontSize: '15px' }}>JobPortal</span>
        </Link>
      </div>

      {/* User */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px', height: '38px', background: '#6366f1', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: '15px', flexShrink: 0,
          }}>
            {currentUser?.name[0]?.toUpperCase()}
          </div>
          <div style={{ minWidth: 0 }}>
            <p style={{ color: '#f1f5f9', fontWeight: 600, fontSize: '13px', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {currentUser?.name}
            </p>
            <p style={{ color: '#64748b', fontSize: '11px', margin: '2px 0 0', textTransform: 'capitalize' }}>
              {currentUser?.role}
            </p>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {items.map(item => (
          <button key={item.label} onClick={item.onClick} style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 12px', borderRadius: '10px', border: 'none', cursor: 'pointer',
            textAlign: 'left', fontSize: '13px', fontWeight: item.active ? 600 : 400,
            background: item.active ? '#6366f1' : 'transparent',
            color: item.active ? '#fff' : '#94a3b8',
            transition: 'all 0.12s',
          }}
            onMouseOver={e => !item.active && (e.currentTarget.style.background = '#1e293b', e.currentTarget.style.color = '#e2e8f0')}
            onMouseOut={e => !item.active && (e.currentTarget.style.background = 'transparent', e.currentTarget.style.color = '#94a3b8')}
          >
            <span style={{ fontSize: '16px', lineHeight: 1 }}>{item.icon}</span>
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.label === 'Notifications' && unread > 0 && (
              <span style={{
                background: '#ef4444', color: '#fff', fontSize: '10px', fontWeight: 700,
                padding: '1px 6px', borderRadius: '999px', minWidth: '18px', textAlign: 'center',
              }}>{unread}</span>
            )}
            {item.badge != null && item.badge > 0 && item.label !== 'Notifications' && (
              <span style={{
                background: '#1e293b', color: '#64748b', fontSize: '11px', fontWeight: 600,
                padding: '1px 7px', borderRadius: '999px',
              }}>{item.badge}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Footer links */}
      <div style={{ padding: '10px 10px 16px', borderTop: '1px solid #1e293b' }}>
        <Link to="/jobs" style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '10px 12px', borderRadius: '10px', textDecoration: 'none',
          color: '#64748b', fontSize: '13px', fontWeight: 500,
        }}
          onMouseOver={e => { e.currentTarget.style.background = '#1e293b'; e.currentTarget.style.color = '#e2e8f0'; }}
          onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}
        >
          <span>🔍</span><span>Browse Jobs</span>
        </Link>
        <button onClick={handleLogout} style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
          padding: '10px 12px', borderRadius: '10px', border: 'none', cursor: 'pointer',
          textAlign: 'left', background: 'transparent', color: '#64748b',
          fontSize: '13px', fontWeight: 500, transition: 'all 0.12s',
        }}
          onMouseOver={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.1)'; e.currentTarget.style.color = '#f87171'; }}
          onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}
        >
          <span>🚪</span><span>Logout</span>
        </button>
      </div>
    </aside>
  );
}