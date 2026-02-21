import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/common/Sidebar';
import ResumeModal from '../../components/common/ResumeModal';

const STATUS_OPTIONS = ['Shortlisted', 'Interview Scheduled', 'Rejected', 'Selected'];

const STATUS_STYLE = {
  Applied:             { bg: '#eff6ff', text: '#1d4ed8' },
  Shortlisted:         { bg: '#eef2ff', text: '#4338ca' },
  'Interview Scheduled': { bg: '#fffbeb', text: '#b45309' },
  Rejected:            { bg: '#fef2f2', text: '#dc2626' },
  Selected:            { bg: '#ecfdf5', text: '#059669' },
};

const inp = { width: '100%', padding: '10px 12px', border: '1.5px solid #e5e7eb', borderRadius: '8px', fontSize: '13px', color: '#111827', outline: 'none', boxSizing: 'border-box', background: '#fafafa' };
const sel = { ...inp, cursor: 'pointer' };

function PostJobForm({ onSubmit, onCancel }) {
  const [f, setF] = useState({ title: '', description: '', skills: '', experience: '', location: '', salary: '', type: 'Full-time', expiry: '' });
  return (
    <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '28px 32px' }}>
      <h2 style={{ fontWeight: 800, color: '#111827', fontSize: '1.15rem', marginBottom: '24px' }}>Post New Job</h2>
      <form onSubmit={e => { e.preventDefault(); onSubmit(f); }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          {[['Job Title', 'title', 'e.g. Senior React Developer'], ['Location', 'location', 'e.g. Remote or New York']].map(([label, key, ph]) => (
            <div key={key}>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label} *</label>
              <input required value={f[key]} onChange={e => setF({ ...f, [key]: e.target.value })} style={inp} placeholder={ph} />
            </div>
          ))}
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Description *</label>
          <textarea required rows={4} value={f.description} onChange={e => setF({ ...f, description: e.target.value })} style={{ ...inp, resize: 'none' }} placeholder="Describe the role, responsibilities, and requirements…" />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Skills *</label>
          <input required value={f.skills} onChange={e => setF({ ...f, skills: e.target.value })} style={inp} placeholder="React, Node.js, PostgreSQL (comma-separated)" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Experience *</label>
            <select required value={f.experience} onChange={e => setF({ ...f, experience: e.target.value })} style={sel}>
              <option value="">Select</option>
              {['0-1 years','1-2 years','2-4 years','3-5 years','5+ years'].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Type *</label>
            <select required value={f.type} onChange={e => setF({ ...f, type: e.target.value })} style={sel}>
              {['Full-time','Part-time','Contract','Remote','Internship'].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Expiry *</label>
            <input required type="date" value={f.expiry} min={new Date().toISOString().split('T')[0]} onChange={e => setF({ ...f, expiry: e.target.value })} style={inp} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Salary *</label>
            <input required value={f.salary} onChange={e => setF({ ...f, salary: e.target.value })} style={inp} placeholder="$80K – $100K" />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '11px 28px', borderRadius: '8px', fontWeight: 700, fontSize: '14px', cursor: 'pointer' }}>
            Post Job
          </button>
          <button type="button" onClick={onCancel} style={{ background: '#fff', color: '#374151', border: '1.5px solid #e5e7eb', padding: '11px 20px', borderRadius: '8px', fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function AppRow({ app, onStatus, onResume }) {
  const sc = STATUS_STYLE[app.status] || { bg: '#f3f4f6', text: '#374151' };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: '12px', background: '#fff' }}>
      <div style={{ width: '38px', height: '38px', background: '#eef2ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6366f1', fontWeight: 700, fontSize: '14px', flexShrink: 0 }}>
        {app.applicantName[0]}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontWeight: 600, color: '#111827', fontSize: '13px', margin: 0 }}>{app.applicantName}</p>
        <p style={{ color: '#6b7280', fontSize: '12px', margin: '1px 0 0' }}>{app.applicantEmail}</p>
        <p style={{ color: '#9ca3af', fontSize: '11px', margin: '2px 0 0' }}>Applied {new Date(app.appliedAt).toLocaleDateString()}</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {app.resumeData && (
          <button onClick={() => onResume(app)} style={{ border: '1px solid #e5e7eb', background: '#f8fafc', color: '#374151', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
            📄 Resume
          </button>
        )}
        <span style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '999px', fontWeight: 600, background: sc.bg, color: sc.text }}>
          {app.status}
        </span>
        <select value="" onChange={e => e.target.value && onStatus(app.id, e.target.value)} style={{ ...sel, width: 'auto', fontSize: '12px', padding: '6px 10px' }}>
          <option value="">Update Status</option>
          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
    </div>
  );
}

function JobCard({ job, apps, expired, onDelete, onViewApps }) {
  const jobApps = apps.filter(a => a.jobId === job.id);
  return (
    <div style={{ background: '#fff', border: `1px solid ${expired ? '#fecaca' : '#e5e7eb'}`, borderRadius: '14px', padding: '20px 22px', opacity: expired ? 0.8 : 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <h3 style={{ fontWeight: 700, color: '#111827', fontSize: '15px', margin: 0 }}>{job.title}</h3>
            {expired && <span style={{ fontSize: '11px', background: '#fee2e2', color: '#dc2626', padding: '2px 8px', borderRadius: '999px', fontWeight: 600 }}>Expired</span>}
            {job.blocked && <span style={{ fontSize: '11px', background: '#ffedd5', color: '#c2410c', padding: '2px 8px', borderRadius: '999px', fontWeight: 600 }}>Blocked</span>}
          </div>
          <div style={{ display: 'flex', gap: '14px', marginTop: '4px', fontSize: '12px', color: '#6b7280' }}>
            <span>📍 {job.location}</span>
            <span>⏱ {job.experience}</span>
            <span>💼 {job.type}</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#6366f1', lineHeight: 1 }}>{jobApps.length}</div>
          <div style={{ fontSize: '11px', color: '#6b7280' }}>applicants</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
        {STATUS_OPTIONS.map(s => {
          const c = jobApps.filter(a => a.status === s).length;
          if (!c) return null;
          const sc = STATUS_STYLE[s];
          return <span key={s} style={{ fontSize: '11px', padding: '2px 9px', borderRadius: '999px', fontWeight: 600, background: sc.bg, color: sc.text }}>{s}: {c}</span>;
        })}
      </div>

      <div style={{ display: 'flex', gap: '8px', paddingTop: '14px', borderTop: '1px solid #f3f4f6', alignItems: 'center' }}>
        <button onClick={() => onViewApps(job.id)} style={{ flex: 1, background: '#6366f1', color: '#fff', border: 'none', padding: '9px', borderRadius: '8px', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>
          View Applications ({jobApps.length})
        </button>
        <button onClick={() => onDelete(job.id)} style={{ border: '1px solid #fecaca', background: '#fff', color: '#dc2626', padding: '9px 14px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' }}>
          Delete
        </button>
        <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#9ca3af' }}>
          Expires {new Date(job.expiry).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}

export default function RecruiterDashboard() {
  const { currentUser, jobs, applications, postJob, deleteJob, isJobExpired, updateApplicationStatus } = useApp();
  const [tab, setTab] = useState('myJobs');
  const [selJobId, setSelJobId] = useState(null);
  const [resumeModal, setResumeModal] = useState(null);

  const myJobs = jobs.filter(j => j.recruiterId === currentUser.id);
  const myApps = applications.filter(a => a.recruiterId === currentUser.id);
  const activeJobs = myJobs.filter(j => !isJobExpired(j));
  const expiredJobs = myJobs.filter(j => isJobExpired(j));
  const selJob = myJobs.find(j => j.id === selJobId);
  const visibleApps = selJobId ? applications.filter(a => a.jobId === selJobId) : myApps;

  const sidebarItems = [
    { icon: '📋', label: 'My Jobs',          active: tab === 'myJobs',      badge: myJobs.length,   onClick: () => { setTab('myJobs'); setSelJobId(null); } },
    { icon: '➕', label: 'Post Job',         active: tab === 'postJob',     onClick: () => setTab('postJob') },
    { icon: '👥', label: 'All Applications', active: tab === 'applications' && !selJobId, badge: myApps.length, onClick: () => { setTab('applications'); setSelJobId(null); } },
    { icon: '✅', label: 'Active Jobs',      active: tab === 'active',      badge: activeJobs.length, onClick: () => setTab('active') },
    { icon: '⌛', label: 'Expired Jobs',     active: tab === 'expired',     badge: expiredJobs.length, onClick: () => setTab('expired') },
  ];

  const renderJobs = (list) => !list.length ? (
    <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '16px', padding: '56px', textAlign: 'center' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>📋</div>
      <p style={{ fontWeight: 600, color: '#374151', marginBottom: '4px' }}>No jobs found</p>
      <button onClick={() => setTab('postJob')} style={{ color: '#6366f1', background: 'none', border: 'none', cursor: 'pointer', fontSize: '13px' }}>Post your first job →</button>
    </div>
  ) : (
    <div style={{ display: 'grid', gap: '14px' }}>
      {list.map(j => (
        <JobCard key={j.id} job={j} apps={applications} expired={isJobExpired(j)}
          onDelete={deleteJob} onViewApps={id => { setSelJobId(id); setTab('applications'); }} />
      ))}
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Sidebar items={sidebarItems} />
      {resumeModal && <ResumeModal resumeData={resumeModal.resumeData} resumeName={resumeModal.resumeName} applicantName={resumeModal.applicantName} onClose={() => setResumeModal(null)} />}

      <main style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '18px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#111827', margin: 0 }}>Recruiter Dashboard</h1>
            <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '2px' }}>{currentUser.company || currentUser.name}</p>
          </div>
          <button onClick={() => setTab('postJob')} style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '9px 20px', borderRadius: '8px', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>
            + Post New Job
          </button>
        </div>

        <div style={{ padding: '28px 32px' }}>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '24px' }}>
            {[
              { label: 'Total Jobs',   value: myJobs.length,   icon: '📋', color: '#6366f1' },
              { label: 'Active Jobs',  value: activeJobs.length, icon: '✅', color: '#10b981' },
              { label: 'Applications', value: myApps.length,   icon: '👥', color: '#3b82f6' },
              { label: 'Shortlisted',  value: myApps.filter(a => a.status === 'Shortlisted').length, icon: '⭐', color: '#f59e0b' },
            ].map(s => (
              <div key={s.label} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '14px', padding: '18px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ fontSize: '1.6rem' }}>{s.icon}</span>
                <div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {tab === 'postJob' && <PostJobForm onSubmit={d => { postJob(d); setTab('myJobs'); }} onCancel={() => setTab('myJobs')} />}
          {tab === 'myJobs'   && renderJobs(myJobs)}
          {tab === 'active'   && renderJobs(activeJobs)}
          {tab === 'expired'  && renderJobs(expiredJobs)}

          {tab === 'applications' && (
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                {selJob && (
                  <button onClick={() => setSelJobId(null)} style={{ background: 'none', border: 'none', color: '#6b7280', fontSize: '13px', cursor: 'pointer' }}>← All</button>
                )}
                <h2 style={{ fontWeight: 800, color: '#111827', fontSize: '1.1rem', margin: 0 }}>
                  {selJob ? `"${selJob.title}" Applications` : 'All Applications'}
                </h2>
                <span style={{ fontSize: '12px', padding: '2px 10px', borderRadius: '999px', fontWeight: 600, background: '#eef2ff', color: '#4338ca' }}>
                  {visibleApps.length}
                </span>
              </div>
              {!visibleApps.length ? (
                <div style={{ textAlign: 'center', padding: '48px', color: '#9ca3af' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>👥</div>
                  <p style={{ fontWeight: 600 }}>No applications yet</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {visibleApps.map(app => (
                    <AppRow key={app.id} app={app} onStatus={updateApplicationStatus} onResume={setResumeModal} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}