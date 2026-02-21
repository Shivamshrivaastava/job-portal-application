import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Navbar from '../components/common/Navbar';

const EXP_OPTIONS = ['All', '0-1 years', '1-2 years', '2-4 years', '3-5 years', '5+ years'];
const TYPE_OPTIONS = ['All', 'Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];

const pill = (active) => ({
  display: 'block', width: '100%', textAlign: 'left',
  padding: '7px 12px', borderRadius: '8px', border: 'none',
  fontSize: '13px', fontWeight: active ? 600 : 400,
  cursor: 'pointer', transition: 'all 0.12s',
  background: active ? '#6366f1' : 'transparent',
  color: active ? '#fff' : '#4b5563',
});

function JobCard({ job, expired, hasApplied }) {
  const skillList = job.skills.split(',').slice(0, 4);
  return (
    <div style={{
      background: '#fff', border: `1px solid ${expired ? '#fecaca' : '#e5e7eb'}`,
      borderRadius: '16px', padding: '24px', opacity: expired ? 0.75 : 1,
      transition: 'box-shadow 0.2s',
    }}
      onMouseOver={e => !expired && (e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.08)')}
      onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '10px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#111827', margin: 0 }}>{job.title}</h3>
            {expired && (
              <span style={{ fontSize: '11px', background: '#fee2e2', color: '#dc2626', padding: '2px 8px', borderRadius: '999px', fontWeight: 600 }}>
                Expired
              </span>
            )}
            {hasApplied && (
              <span style={{ fontSize: '11px', background: '#d1fae5', color: '#059669', padding: '2px 8px', borderRadius: '999px', fontWeight: 600 }}>
                ✓ Applied
              </span>
            )}
          </div>
          <p style={{ fontSize: '14px', color: '#6366f1', fontWeight: 600, marginTop: '2px' }}>{job.company}</p>
        </div>
        <span style={{
          fontSize: '12px', background: '#f3f4f6', color: '#374151',
          padding: '4px 12px', borderRadius: '999px', fontWeight: 500, whiteSpace: 'nowrap',
        }}>
          {job.type}
        </span>
      </div>

      <p style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.6, marginBottom: '14px',
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>
        {job.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
        {skillList.map(s => (
          <span key={s} style={{
            fontSize: '12px', background: '#eef2ff', color: '#4f46e5',
            padding: '3px 10px', borderRadius: '6px', fontWeight: 500,
          }}>{s.trim()}</span>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#6b7280' }}>
          <span>📍 {job.location}</span>
          <span>⏱ {job.experience}</span>
          <span>💰 {job.salary}</span>
        </div>
        <Link to={`/jobs/${job.id}`} style={{
          fontSize: '13px', background: expired ? '#f3f4f6' : '#6366f1',
          color: expired ? '#9ca3af' : '#fff', padding: '8px 18px',
          borderRadius: '8px', textDecoration: 'none', fontWeight: 600,
        }}>
          {expired ? 'View' : 'View Details →'}
        </Link>
      </div>

      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #f3f4f6', fontSize: '11px', color: '#9ca3af' }}>
        Expires: {new Date(job.expiry).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
      </div>
    </div>
  );
}

export default function JobsPage() {
  const { jobs, applications, currentUser, isJobExpired } = useApp();
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('All');
  const [jobType, setJobType] = useState('All');
  const [showExpired, setShowExpired] = useState(false);

  const locations = useMemo(() => ['All', ...new Set(jobs.map(j => j.location))], [jobs]);

  const filtered = useMemo(() => jobs.filter(job => {
    if (job.blocked) return false;
    if (!showExpired && isJobExpired(job)) return false;
    const q = search.toLowerCase();
    if (q && ![job.title, job.company, job.skills, job.description].some(f => f.toLowerCase().includes(q))) return false;
    if (location && location !== 'All' && job.location !== location) return false;
    if (experience !== 'All' && job.experience !== experience) return false;
    if (jobType !== 'All' && job.type !== jobType) return false;
    return true;
  }), [jobs, search, location, experience, jobType, showExpired, isJobExpired]);

  const appliedSet = useMemo(() => new Set(
    applications.filter(a => a.applicantId === currentUser?.id).map(a => a.jobId)
  ), [applications, currentUser]);

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Navbar />

      {/* Search hero */}
      <div style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)', padding: '48px 24px' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <h1 style={{ color: '#fff', fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }}>Find Your Next Job</h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px', marginBottom: '24px' }}>
            {filtered.length} open position{filtered.length !== 1 ? 's' : ''} available
          </p>
          <div style={{
            display: 'flex', background: '#fff', borderRadius: '12px',
            padding: '6px', gap: '6px', maxWidth: '640px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          }}>
            <input
              type="text" value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by title, skill, or company…"
              style={{
                flex: 1, padding: '10px 14px', border: 'none', outline: 'none',
                fontSize: '14px', color: '#111827', background: 'transparent',
              }}
            />
            <button style={{
              background: '#6366f1', color: '#fff', border: 'none',
              padding: '10px 24px', borderRadius: '8px', fontWeight: 600,
              fontSize: '14px', cursor: 'pointer',
            }}>Search</button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>

          {/* Filters */}
          <aside style={{
            width: '220px', flexShrink: 0,
            background: '#fff', borderRadius: '16px',
            border: '1px solid #e5e7eb', padding: '20px',
            position: 'sticky', top: '80px',
          }}>
            <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '16px' }}>
              Filters
            </h3>

            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                Location
              </p>
              <select value={location} onChange={e => setLocation(e.target.value)} style={{
                width: '100%', padding: '8px 10px', border: '1.5px solid #e5e7eb',
                borderRadius: '8px', fontSize: '13px', color: '#374151',
                outline: 'none', background: '#fff', cursor: 'pointer',
              }}>
                {locations.map(l => <option key={l} value={l === 'All' ? '' : l}>{l}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                Experience
              </p>
              {EXP_OPTIONS.map(e => (
                <button key={e} onClick={() => setExperience(e)} style={pill(experience === e)}>
                  {e}
                </button>
              ))}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                Job Type
              </p>
              {TYPE_OPTIONS.map(t => (
                <button key={t} onClick={() => setJobType(t)} style={pill(jobType === t)}>
                  {t}
                </button>
              ))}
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: '#4b5563', marginBottom: '16px' }}>
              <input type="checkbox" checked={showExpired} onChange={e => setShowExpired(e.target.checked)} style={{ width: '14px', height: '14px', accentColor: '#6366f1' }} />
              Show expired
            </label>

            <button onClick={() => { setSearch(''); setLocation(''); setExperience('All'); setJobType('All'); setShowExpired(false); }}
              style={{
                width: '100%', padding: '8px', border: '1px solid #e5e7eb',
                borderRadius: '8px', fontSize: '13px', color: '#6b7280',
                background: '#fff', cursor: 'pointer',
              }}>
              Clear filters
            </button>
          </aside>

          {/* Job List */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {filtered.length === 0 ? (
              <div style={{
                background: '#fff', border: '1px solid #e5e7eb', borderRadius: '16px',
                padding: '64px 24px', textAlign: 'center',
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</div>
                <h3 style={{ color: '#374151', fontWeight: 700, marginBottom: '6px' }}>No jobs found</h3>
                <p style={{ color: '#9ca3af', fontSize: '14px' }}>Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '14px' }}>
                {filtered.map(job => (
                  <JobCard key={job.id} job={job} expired={isJobExpired(job)} hasApplied={appliedSet.has(job.id)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}