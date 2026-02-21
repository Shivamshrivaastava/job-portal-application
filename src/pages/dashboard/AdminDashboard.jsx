import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/common/Sidebar';

const STATUS_STYLE = {
  pending:  { bg: '#fefce8', text: '#92400e', border: '#fde68a' },
  approved: { bg: '#ecfdf5', text: '#065f46', border: '#6ee7b7' },
  rejected: { bg: '#fef2f2', text: '#991b1b', border: '#fca5a5' },
};

const APP_STATUS_COLOR = {
  Applied:              { bg: '#dbeafe', text: '#1d4ed8' },
  Shortlisted:          { bg: '#e0e7ff', text: '#4338ca' },
  'Interview Scheduled':{ bg: '#fef9c3', text: '#92400e' },
  Rejected:             { bg: '#fee2e2', text: '#dc2626' },
  Selected:             { bg: '#d1fae5', text: '#059669' },
};

const BAR_COLOR = {
  approved: '#10b981',
  pending:  '#f59e0b',
  rejected: '#ef4444',
  Applied:              '#3b82f6',
  Shortlisted:          '#6366f1',
  'Interview Scheduled':'#f59e0b',
  Rejected:             '#ef4444',
  Selected:             '#10b981',
};

function RecruiterRow({ user, onApprove, onReject }) {
  const sc = STATUS_STYLE[user.status] || STATUS_STYLE.pending;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '14px',
      padding: '14px 16px', border: '1px solid #e5e7eb',
      borderRadius: '12px', background: '#fff',
    }}>
      <div style={{
        width: '40px', height: '40px', background: '#dbeafe', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#2563eb', fontWeight: 700, fontSize: '14px', flexShrink: 0,
      }}>
        {user.name[0]}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontWeight: 600, color: '#1e293b', fontSize: '13px', margin: 0 }}>{user.name}</p>
        <p style={{ color: '#64748b', fontSize: '12px', margin: '2px 0 0' }}>{user.email}</p>
        {user.company && <p style={{ color: '#6366f1', fontSize: '12px', margin: '1px 0 0' }}>{user.company}</p>}
      </div>
      <span style={{
        fontSize: '11px', padding: '3px 10px', borderRadius: '999px', fontWeight: 600,
        textTransform: 'capitalize', background: sc.bg, color: sc.text, border: `1px solid ${sc.border}`,
      }}>
        {user.status}
      </span>

      {user.status === 'pending' && (
        <div style={{ display: 'flex', gap: '6px' }}>
          <button onClick={() => onApprove(user.id)} style={{
            fontSize: '12px', background: '#16a34a', color: '#fff',
            padding: '6px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 600,
          }}>Approve</button>
          <button onClick={() => onReject(user.id)} style={{
            fontSize: '12px', background: '#dc2626', color: '#fff',
            padding: '6px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 600,
          }}>Reject</button>
        </div>
      )}
      {user.status === 'approved' && (
        <button onClick={() => onReject(user.id)} style={{
          fontSize: '12px', border: '1px solid #fca5a5', color: '#dc2626',
          padding: '6px 12px', borderRadius: '8px', background: '#fff', cursor: 'pointer',
        }}>Revoke</button>
      )}
      {user.status === 'rejected' && (
        <button onClick={() => onApprove(user.id)} style={{
          fontSize: '12px', border: '1px solid #6ee7b7', color: '#059669',
          padding: '6px 12px', borderRadius: '8px', background: '#fff', cursor: 'pointer',
        }}>Approve</button>
      )}
    </div>
  );
}

function JobRow({ job, isExpired, onBlock, onUnblock, applications }) {
  const appCount = applications.filter(a => a.jobId === job.id).length;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '14px',
      padding: '14px 16px', borderRadius: '12px',
      border: `1px solid ${job.blocked ? '#fed7aa' : '#e5e7eb'}`,
      background: job.blocked ? '#fff7ed' : '#fff',
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <p style={{ fontWeight: 600, color: '#1e293b', fontSize: '13px', margin: 0 }}>{job.title}</p>
          {isExpired && (
            <span style={{ fontSize: '11px', background: '#fee2e2', color: '#dc2626', padding: '2px 8px', borderRadius: '999px', fontWeight: 600 }}>
              Expired
            </span>
          )}
          {job.blocked && (
            <span style={{ fontSize: '11px', background: '#ffedd5', color: '#c2410c', padding: '2px 8px', borderRadius: '999px', fontWeight: 600 }}>
              Blocked
            </span>
          )}
        </div>
        <p style={{ color: '#64748b', fontSize: '12px', margin: '3px 0 0' }}>
          {job.company} · {job.location} · {job.type}
        </p>
      </div>
      <div style={{ textAlign: 'center', minWidth: '44px' }}>
        <p style={{ fontSize: '18px', fontWeight: 800, color: '#6366f1', margin: 0 }}>{appCount}</p>
        <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>apps</p>
      </div>
      <div style={{ fontSize: '12px', color: '#64748b', whiteSpace: 'nowrap' }}>
        Expires: {new Date(job.expiry).toLocaleDateString()}
      </div>
      {job.blocked ? (
        <button onClick={() => onUnblock(job.id)} style={{
          fontSize: '12px', background: '#16a34a', color: '#fff',
          padding: '6px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 600,
        }}>Unblock</button>
      ) : (
        <button onClick={() => onBlock(job.id)} style={{
          fontSize: '12px', background: '#f97316', color: '#fff',
          padding: '6px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 600,
        }}>Block</button>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const { users, jobs, applications, approveRecruiter, rejectRecruiter, blockJob, unblockJob, isJobExpired } = useApp();
  const [activeTab, setActiveTab] = useState('recruiters');

  const recruiters = users.filter(u => u.role === 'recruiter');
  const applicants = users.filter(u => u.role === 'applicant');
  const pendingRecruiters = recruiters.filter(r => r.status === 'pending');

  const sidebarItems = [
    { icon: '🏢', label: 'Recruiters',  active: activeTab === 'recruiters',  badge: pendingRecruiters.length || null, onClick: () => setActiveTab('recruiters') },
    { icon: '👤', label: 'Applicants',  active: activeTab === 'applicants',  badge: applicants.length, onClick: () => setActiveTab('applicants') },
    { icon: '📋', label: 'All Jobs',    active: activeTab === 'jobs',         badge: jobs.length, onClick: () => setActiveTab('jobs') },
    { icon: '📊', label: 'Overview',    active: activeTab === 'overview',     onClick: () => setActiveTab('overview') },
  ];

  const STATS = [
    { label: 'Total Users',  value: users.filter(u => u.role !== 'admin').length, icon: '👥', accent: '#6366f1' },
    { label: 'Recruiters',   value: recruiters.length,  icon: '🏢', accent: '#3b82f6' },
    { label: 'Applicants',   value: applicants.length,  icon: '👤', accent: '#10b981' },
    { label: 'Active Jobs',  value: jobs.filter(j => !isJobExpired(j) && !j.blocked).length, icon: '📋', accent: '#8b5cf6' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Sidebar items={sidebarItems} />

      <main style={{ flex: 1, overflow: 'auto' }}>
        {/* Header */}
        <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '18px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#111827', margin: 0 }}>Admin Dashboard</h1>
            <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '2px' }}>Platform management & oversight</p>
          </div>
          {pendingRecruiters.length > 0 && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: '#fefce8', border: '1px solid #fde68a',
              padding: '8px 14px', borderRadius: '10px',
            }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} />
              <span style={{ color: '#92400e', fontSize: '13px', fontWeight: 600 }}>
                {pendingRecruiters.length} recruiter{pendingRecruiters.length > 1 ? 's' : ''} pending approval
              </span>
            </div>
          )}
        </div>

        <div style={{ padding: '28px 32px' }}>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '24px' }}>
            {STATS.map(s => (
              <div key={s.label} style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: '14px', padding: '18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '1.6rem' }}>{s.icon}</span>
                  <div>
                    <p style={{ fontSize: '1.6rem', fontWeight: 800, color: s.accent, margin: 0 }}>{s.value}</p>
                    <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>{s.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recruiters Tab */}
          {activeTab === 'recruiters' && (
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                <h2 style={{ fontWeight: 800, color: '#111827', fontSize: '1.05rem', margin: 0 }}>Recruiter Management</h2>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['pending', 'approved', 'rejected'].map(s => {
                    const sc = STATUS_STYLE[s];
                    return (
                      <span key={s} style={{
                        fontSize: '11px', padding: '2px 10px', borderRadius: '999px', fontWeight: 600,
                        textTransform: 'capitalize', background: sc.bg, color: sc.text,
                      }}>
                        {recruiters.filter(r => r.status === s).length} {s}
                      </span>
                    );
                  })}
                </div>
              </div>

              {recruiters.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 0', color: '#9ca3af' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🏢</div>
                  <p>No recruiters registered yet</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {recruiters
                    .sort((a, b) => ({ pending: 0, approved: 1, rejected: 2 }[a.status] - { pending: 0, approved: 1, rejected: 2 }[b.status]))
                    .map(rec => (
                      <RecruiterRow key={rec.id} user={rec} onApprove={approveRecruiter} onReject={rejectRecruiter} />
                    ))}
                </div>
              )}
            </div>
          )}

          {/* Applicants Tab */}
          {activeTab === 'applicants' && (
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
              <h2 style={{ fontWeight: 800, color: '#111827', fontSize: '1.05rem', marginBottom: '18px' }}>Applicants</h2>
              {applicants.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 0', color: '#9ca3af' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>👤</div>
                  <p>No applicants registered yet</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {applicants.map(app => {
                    const appCount = applications.filter(a => a.applicantId === app.id).length;
                    return (
                      <div key={app.id} style={{
                        display: 'flex', alignItems: 'center', gap: '14px',
                        padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: '12px', background: '#fff',
                      }}>
                        <div style={{
                          width: '40px', height: '40px', background: '#d1fae5', borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: '#059669', fontWeight: 700, fontSize: '14px', flexShrink: 0,
                        }}>
                          {app.name[0]}
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontWeight: 600, color: '#1e293b', fontSize: '13px', margin: 0 }}>{app.name}</p>
                          <p style={{ color: '#64748b', fontSize: '12px', margin: '2px 0 0' }}>{app.email}</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <p style={{ fontWeight: 800, color: '#6366f1', fontSize: '16px', margin: 0 }}>{appCount}</p>
                          <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>applications</p>
                        </div>
                        <span style={{ fontSize: '11px', background: '#d1fae5', color: '#059669', padding: '3px 10px', borderRadius: '999px', fontWeight: 600 }}>
                          Active
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Jobs Tab */}
          {activeTab === 'jobs' && (
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                <h2 style={{ fontWeight: 800, color: '#111827', fontSize: '1.05rem', margin: 0 }}>All Job Postings</h2>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span style={{ fontSize: '11px', background: '#d1fae5', color: '#059669', padding: '3px 10px', borderRadius: '999px', fontWeight: 600 }}>
                    {jobs.filter(j => !isJobExpired(j) && !j.blocked).length} active
                  </span>
                  <span style={{ fontSize: '11px', background: '#fee2e2', color: '#dc2626', padding: '3px 10px', borderRadius: '999px', fontWeight: 600 }}>
                    {jobs.filter(j => isJobExpired(j)).length} expired
                  </span>
                  <span style={{ fontSize: '11px', background: '#ffedd5', color: '#c2410c', padding: '3px 10px', borderRadius: '999px', fontWeight: 600 }}>
                    {jobs.filter(j => j.blocked).length} blocked
                  </span>
                </div>
              </div>

              {jobs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 0', color: '#9ca3af' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>📋</div>
                  <p>No jobs posted yet</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {jobs.map(job => (
                    <JobRow
                      key={job.id} job={job} isExpired={isJobExpired(job)}
                      onBlock={blockJob} onUnblock={unblockJob} applications={applications}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>
                {/* Recruiter Status */}
                <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
                  <h3 style={{ fontWeight: 800, color: '#111827', fontSize: '14px', marginBottom: '16px' }}>Recruiter Status</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {['pending', 'approved', 'rejected'].map(s => {
                      const count = recruiters.filter(r => r.status === s).length;
                      const pct = recruiters.length > 0 ? Math.round((count / recruiters.length) * 100) : 0;
                      return (
                        <div key={s}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                            <span style={{ textTransform: 'capitalize', color: '#4b5563' }}>{s}</span>
                            <span style={{ fontWeight: 600, color: '#111827' }}>{count}</span>
                          </div>
                          <div style={{ background: '#e5e7eb', borderRadius: '999px', height: '8px', overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, height: '8px', borderRadius: '999px', background: BAR_COLOR[s], transition: 'width 0.3s' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Application Status */}
                <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
                  <h3 style={{ fontWeight: 800, color: '#111827', fontSize: '14px', marginBottom: '16px' }}>Application Status</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {['Applied', 'Shortlisted', 'Interview Scheduled', 'Rejected', 'Selected'].map(s => {
                      const count = applications.filter(a => a.status === s).length;
                      const pct = applications.length > 0 ? Math.round((count / applications.length) * 100) : 0;
                      return (
                        <div key={s}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                            <span style={{ color: '#4b5563' }}>{s}</span>
                            <span style={{ fontWeight: 600, color: '#111827' }}>{count}</span>
                          </div>
                          <div style={{ background: '#e5e7eb', borderRadius: '999px', height: '8px', overflow: 'hidden' }}>
                            <div style={{ width: `${pct}%`, height: '8px', borderRadius: '999px', background: BAR_COLOR[s], transition: 'width 0.3s' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recent Applications */}
              <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
                <h3 style={{ fontWeight: 800, color: '#111827', fontSize: '14px', marginBottom: '16px' }}>Recent Applications</h3>
                {applications.length === 0 ? (
                  <p style={{ color: '#9ca3af', fontSize: '13px', textAlign: 'center', padding: '16px 0' }}>No applications yet</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[...applications].reverse().slice(0, 10).map(app => {
                      const sc = APP_STATUS_COLOR[app.status] || { bg: '#f3f4f6', text: '#374151' };
                      return (
                        <div key={app.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
                          <div style={{
                            width: '28px', height: '28px', background: '#e0e7ff', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#6366f1', fontSize: '11px', fontWeight: 700, flexShrink: 0,
                          }}>
                            {app.applicantName[0]}
                          </div>
                          <span style={{ fontWeight: 600, color: '#1e293b' }}>{app.applicantName}</span>
                          <span style={{ color: '#94a3b8' }}>applied to</span>
                          <span style={{ color: '#6366f1', fontWeight: 600 }}>{app.jobTitle}</span>
                          <span style={{
                            marginLeft: 'auto', fontSize: '11px', padding: '2px 10px', borderRadius: '999px',
                            fontWeight: 600, background: sc.bg, color: sc.text,
                          }}>
                            {app.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}