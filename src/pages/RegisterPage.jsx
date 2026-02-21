import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const inp = (focused, name) => ({
  width: '100%', padding: '11px 14px',
  border: `1.5px solid ${focused === name ? '#6366f1' : '#e5e7eb'}`,
  borderRadius: '10px', fontSize: '14px', color: '#111827',
  outline: 'none', boxSizing: 'border-box', background: '#fafafa',
  transition: 'border-color 0.15s',
});

export default function RegisterPage() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get('role') || 'applicant';

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    role: defaultRole, company: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (form.role === 'recruiter' && !form.company.trim()) { setError('Company name is required for recruiters.'); return; }
    setLoading(true);
    setTimeout(() => {
      const result = register({ name: form.name, email: form.email, password: form.password, role: form.role, company: form.company });
      setLoading(false);
      if (result.error) setError(result.error);
      else navigate('/login');
    }, 400);
  };

  const isRecruiter = form.role === 'recruiter';

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px', fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <div style={{ width: '100%', maxWidth: '460px' }}>
        <div style={{
          background: '#fff', borderRadius: '24px',
          boxShadow: '0 32px 80px rgba(0,0,0,0.4)', overflow: 'hidden',
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
            padding: '36px 40px 32px', textAlign: 'center',
          }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <div style={{
                width: '48px', height: '48px', background: 'rgba(255,255,255,0.2)',
                borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px', fontSize: '16px', fontWeight: 900, color: '#fff',
              }}>JP</div>
            </Link>
            <h1 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>Create Account</h1>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginTop: '6px' }}>Join JobPortal today</p>
          </div>

          <div style={{ padding: '32px 40px' }}>
            {/* Role Toggle */}
            <div style={{
              display: 'flex', background: '#f3f4f6', borderRadius: '12px',
              padding: '4px', marginBottom: '24px', gap: '4px',
            }}>
              {['applicant', 'recruiter'].map(role => (
                <button key={role} type="button"
                  onClick={() => setForm({ ...form, role })}
                  style={{
                    flex: 1, padding: '9px', borderRadius: '9px', border: 'none',
                    fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                    transition: 'all 0.15s', textTransform: 'capitalize',
                    background: form.role === role ? '#fff' : 'transparent',
                    color: form.role === role ? '#6366f1' : '#6b7280',
                    boxShadow: form.role === role ? '0 1px 4px rgba(0,0,0,0.12)' : 'none',
                  }}
                >
                  {role === 'applicant' ? '👤 Applicant' : '🏢 Recruiter'}
                </button>
              ))}
            </div>

            {isRecruiter && (
              <div style={{
                background: '#fffbeb', border: '1px solid #fde68a',
                borderRadius: '10px', padding: '12px 14px', marginBottom: '20px',
                fontSize: '13px', color: '#92400e',
              }}>
                <strong>Note:</strong> Recruiter accounts require admin approval before you can access the dashboard.
              </div>
            )}

            {error && (
              <div style={{
                background: '#fef2f2', border: '1px solid #fecaca',
                color: '#dc2626', fontSize: '13px', padding: '12px 14px',
                borderRadius: '10px', marginBottom: '20px',
              }}>{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Full Name
                  </label>
                  <input type="text" required value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    onFocus={() => setFocused('name')} onBlur={() => setFocused('')}
                    style={inp(focused, 'name')} placeholder="Jane Doe"
                  />
                </div>

                {isRecruiter && (
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                      Company Name
                    </label>
                    <input type="text" required value={form.company}
                      onChange={e => setForm({ ...form, company: e.target.value })}
                      onFocus={() => setFocused('company')} onBlur={() => setFocused('')}
                      style={inp(focused, 'company')} placeholder="Acme Corp"
                    />
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                    Email Address
                  </label>
                  <input type="email" required value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocused('email')} onBlur={() => setFocused('')}
                    style={inp(focused, 'email')} placeholder="you@example.com"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                      Password
                    </label>
                    <input type="password" required value={form.password}
                      onChange={e => setForm({ ...form, password: e.target.value })}
                      onFocus={() => setFocused('pass')} onBlur={() => setFocused('')}
                      style={inp(focused, 'pass')} placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>
                      Confirm
                    </label>
                    <input type="password" required value={form.confirmPassword}
                      onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                      onFocus={() => setFocused('confirm')} onBlur={() => setFocused('')}
                      style={inp(focused, 'confirm')} placeholder="••••••••"
                    />
                  </div>
                </div>

                <button type="submit" disabled={loading} style={{
                  width: '100%', padding: '13px',
                  background: 'linear-gradient(135deg, #4f46e5, #6366f1)',
                  color: '#fff', fontWeight: 700, fontSize: '15px',
                  border: 'none', borderRadius: '10px', cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
                  opacity: loading ? 0.7 : 1, marginTop: '4px',
                }}>
                  {loading ? 'Creating account…' : 'Create Account →'}
                </button>
              </div>
            </form>

            <p style={{ textAlign: 'center', fontSize: '13px', color: '#6b7280', marginTop: '20px' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#6366f1', fontWeight: 600, textDecoration: 'none' }}>
                Sign In
              </Link>
            </p>
          </div>
        </div>

        <Link to="/" style={{
          display: 'block', textAlign: 'center', color: 'rgba(255,255,255,0.5)',
          fontSize: '13px', textDecoration: 'none', marginTop: '20px',
        }}>← Back to Home</Link>
      </div>
    </div>
  );
}