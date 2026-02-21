import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const ROLE_COLORS = {
  admin: { bg: '#fee2e2', text: '#dc2626' },
  recruiter: { bg: '#dbeafe', text: '#2563eb' },
  applicant: { bg: '#d1fae5', text: '#059669' },
};

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const rc = currentUser ? (ROLE_COLORS[currentUser.role] || { bg: '#f3f4f6', text: '#374151' }) : null;

  return (
    <nav style={{
      background: '#fff', borderBottom: '1px solid #e5e7eb',
      position: 'sticky', top: 0, zIndex: 40,
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <div style={{
        maxWidth: '1120px', margin: '0 auto', padding: '0 24px',
        height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px', height: '32px', background: '#6366f1', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '12px', fontWeight: 900, color: '#fff', letterSpacing: '-0.5px',
          }}>JP</div>
          <span style={{ fontWeight: 800, color: '#111827', fontSize: '1rem' }}>JobPortal</span>
        </Link>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link to="/jobs" style={{ color: '#4b5563', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
            Browse Jobs
          </Link>

          {currentUser ? (
            <>
              <Link to={`/dashboard/${currentUser.role}`} style={{ color: '#4b5563', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
                Dashboard
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '32px', height: '32px', background: '#6366f1', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontWeight: 700, fontSize: '13px',
                }}>
                  {currentUser.name[0].toUpperCase()}
                </div>
                <span style={{
                  fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '999px',
                  background: rc.bg, color: rc.text, textTransform: 'capitalize',
                }}>
                  {currentUser.role}
                </span>
                <button onClick={handleLogout} style={{
                  background: 'none', border: 'none', color: '#6b7280', fontSize: '14px',
                  cursor: 'pointer', fontWeight: 500, padding: 0,
                }}>
                  Logout
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <Link to="/login" style={{
                color: '#374151', fontSize: '14px', fontWeight: 600, textDecoration: 'none',
                padding: '7px 16px', borderRadius: '8px', border: '1px solid #e5e7eb',
              }}>Login</Link>
              <Link to="/register" style={{
                color: '#fff', fontSize: '14px', fontWeight: 600, textDecoration: 'none',
                padding: '7px 16px', borderRadius: '8px', background: '#6366f1',
              }}>Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}