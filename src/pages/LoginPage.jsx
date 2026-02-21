import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const S = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '24px', fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  card: {
    background: '#fff', borderRadius: '24px',
    boxShadow: '0 32px 80px rgba(0,0,0,0.4)',
    width: '100%', maxWidth: '440px', overflow: 'hidden',
  },
  cardHeader: {
    background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
    padding: '40px 40px 36px', textAlign: 'center',
  },
  logoBox: {
    width: '52px', height: '52px', background: 'rgba(255,255,255,0.2)',
    borderRadius: '14px', display: 'flex', alignItems: 'center',
    justifyContent: 'center', margin: '0 auto 20px',
    fontSize: '18px', fontWeight: 900, color: '#fff', letterSpacing: '-0.5px',
  },
  cardTitle: { color: '#fff', fontSize: '1.6rem', fontWeight: 800, margin: 0 },
  cardSubtitle: { color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginTop: '6px' },
  cardBody: { padding: '36px 40px' },
  label: {
    display: 'block', fontSize: '13px', fontWeight: 600,
    color: '#374151', marginBottom: '6px',
  },
  input: {
    width: '100%', padding: '11px 14px',
    border: '1.5px solid #e5e7eb', borderRadius: '10px',
    fontSize: '14px', color: '#111827', outline: 'none',
    transition: 'border-color 0.15s', boxSizing: 'border-box',
    background: '#fafafa',
  },
  btn: {
    width: '100%', padding: '13px',
    background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
    color: '#fff', fontWeight: 700, fontSize: '15px',
    border: 'none', borderRadius: '10px', cursor: 'pointer',
    boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
    marginTop: '4px',
  },
  error: {
    background: '#fef2f2', border: '1px solid #fecaca',
    color: '#dc2626', fontSize: '13px', padding: '12px 14px',
    borderRadius: '10px', marginBottom: '20px',
  },
  divider: {
    borderTop: '1px solid #f3f4f6', paddingTop: '20px', marginTop: '24px',
  },
  demoLabel: {
    fontSize: '11px', fontWeight: 700, color: '#9ca3af',
    textTransform: 'uppercase', letterSpacing: '0.08em',
    textAlign: 'center', marginBottom: '12px',
  },
  demoGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' },
  backLink: {
    display: 'block', textAlign: 'center', color: 'rgba(255,255,255,0.5)',
    fontSize: '13px', textDecoration: 'none', marginTop: '20px',
  },
};

const DEMOS = [
  { label: 'Admin', email: 'admin@jobportal.com', password: 'admin123', color: '#ef4444' },
  { label: 'Recruiter', email: 'hr@techcorp.com', password: 'recruiter123', color: '#3b82f6' },
  { label: 'Applicant', email: 'john@example.com', password: 'applicant123', color: '#10b981' },
];

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      const result = login(form.email, form.password);
      setLoading(false);
      if (result.error) setError(result.error);
      else navigate(`/dashboard/${result.user.role}`);
    }, 400);
  };

  return (
    <div style={S.page}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={S.card}>
          <div style={S.cardHeader}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <div style={S.logoBox}>JP</div>
            </Link>
            <h1 style={S.cardTitle}>Welcome back</h1>
            <p style={S.cardSubtitle}>Sign in to your account</p>
          </div>

          <div style={S.cardBody}>
            {error && <div style={S.error}>{error}</div>}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '16px' }}>
                <label style={S.label}>Email Address</label>
                <input
                  type="email" required value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused('')}
                  style={{ ...S.input, borderColor: focused === 'email' ? '#6366f1' : '#e5e7eb' }}
                  placeholder="you@example.com"
                />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={S.label}>Password</label>
                <input
                  type="password" required value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onFocus={() => setFocused('password')}
                  onBlur={() => setFocused('')}
                  style={{ ...S.input, borderColor: focused === 'password' ? '#6366f1' : '#e5e7eb' }}
                  placeholder="••••••••"
                />
              </div>
              <button type="submit" disabled={loading} style={{ ...S.btn, opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Signing in…' : 'Sign In →'}
              </button>
            </form>

            <p style={{ textAlign: 'center', fontSize: '13px', color: '#6b7280', marginTop: '20px' }}>
              Don't have an account?{' '}
              <Link to="/register" style={{ color: '#6366f1', fontWeight: 600, textDecoration: 'none' }}>
                Register
              </Link>
            </p>

            <div style={S.divider}>
              <p style={S.demoLabel}>Quick demo login</p>
              <div style={S.demoGrid}>
                {DEMOS.map(d => (
                  <button key={d.label} type="button"
                    onClick={() => setForm({ email: d.email, password: d.password })}
                    style={{
                      border: `1.5px solid ${d.color}22`, borderRadius: '8px',
                      padding: '8px 4px', fontSize: '12px', fontWeight: 600,
                      color: d.color, background: `${d.color}08`,
                      cursor: 'pointer', transition: 'background 0.15s',
                    }}
                    onMouseOver={e => e.currentTarget.style.background = `${d.color}18`}
                    onMouseOut={e => e.currentTarget.style.background = `${d.color}08`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Link to="/" style={S.backLink}>← Back to Home</Link>
      </div>
    </div>
  );
}