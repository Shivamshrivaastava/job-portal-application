import { useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Navbar from '../components/common/Navbar';

const STATUS_STYLE = {
  Applied:              { bg: '#dbeafe', text: '#1d4ed8' },
  Shortlisted:          { bg: '#e0e7ff', text: '#4338ca' },
  'Interview Scheduled':{ bg: '#fef9c3', text: '#92400e' },
  Rejected:             { bg: '#fee2e2', text: '#dc2626' },
  Selected:             { bg: '#d1fae5', text: '#059669' },
};

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, applications, currentUser, applyToJob, isJobExpired } = useApp();
  const fileRef = useRef(null);

  const job = jobs.find(j => j.id === id);
  const [resumeFile, setResumeFile] = useState(null);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState('');
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [dropHover, setDropHover] = useState(false);

  if (!job) {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <Navbar />
        <div style={{ maxWidth: '640px', margin: '0 auto', padding: '64px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e293b', marginBottom: '8px' }}>Job not found</h2>
          <Link to="/jobs" style={{ color: '#6366f1', fontSize: '14px', textDecoration: 'none' }}>← Back to Jobs</Link>
        </div>
      </div>
    );
  }

  const expired = isJobExpired(job);
  const existingApp = currentUser
    ? applications.find(a => a.jobId === job.id && a.applicantId === currentUser.id)
    : null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError('Only PDF files are accepted.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = (ev) => { file._dataUrl = ev.target.result; setResumeFile(file); };
    reader.readAsDataURL(file);
  };

  const handleApply = () => {
    if (!resumeFile) { setError('Please upload your resume (PDF only).'); return; }
    setApplying(true);
    setTimeout(() => {
      const result = applyToJob(job.id, resumeFile);
      setApplying(false);
      if (result.error) { setError(result.error); }
      else { setShowApplyForm(false); navigate('/dashboard/applicant'); }
    }, 600);
  };

  const skillList = job.skills.split(',').map(s => s.trim()).filter(Boolean);
  const overviewItems = [
    { label: 'Posted by', value: job.recruiterName },
    { label: 'Company',   value: job.company },
    { label: 'Job Type',  value: job.type },
    { label: 'Experience',value: job.experience },
    { label: 'Salary',    value: job.salary },
    { label: 'Location',  value: job.location },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '32px 24px' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#64748b', marginBottom: '24px' }}>
          <Link to="/jobs" style={{ color: '#6366f1', textDecoration: 'none' }}>Jobs</Link>
          <span>›</span>
          <span style={{ color: '#1e293b', fontWeight: 600 }}>{job.title}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '24px', alignItems: 'flex-start' }}>
          {/* Main Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Header Card */}
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '56px', height: '56px', background: '#e0e7ff', borderRadius: '14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', fontWeight: 800, color: '#6366f1', flexShrink: 0,
                }}>
                  {job.company[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                    <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#111827', margin: 0 }}>{job.title}</h1>
                    {expired && (
                      <span style={{ fontSize: '11px', background: '#fee2e2', color: '#dc2626', padding: '2px 10px', borderRadius: '999px', fontWeight: 600 }}>
                        Expired
                      </span>
                    )}
                    {job.blocked && (
                      <span style={{ fontSize: '11px', background: '#ffedd5', color: '#c2410c', padding: '2px 10px', borderRadius: '999px', fontWeight: 600 }}>
                        Blocked
                      </span>
                    )}
                  </div>
                  <p style={{ color: '#6366f1', fontWeight: 600, fontSize: '14px', margin: 0 }}>{job.company}</p>
                </div>
              </div>

              {/* Meta grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
                {[
                  { label: 'Location',   value: `📍 ${job.location}` },
                  { label: 'Experience', value: `⏱ ${job.experience}` },
                  { label: 'Type',       value: `💼 ${job.type}` },
                  { label: 'Salary',     value: `💰 ${job.salary}` },
                ].map(m => (
                  <div key={m.label} style={{
                    textAlign: 'center', background: '#f8fafc',
                    borderRadius: '12px', padding: '12px 8px',
                  }}>
                    <p style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{m.label}</p>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#374151', margin: 0 }}>{m.value}</p>
                  </div>
                ))}
              </div>

              <div>
                <h2 style={{ fontWeight: 700, color: '#111827', fontSize: '14px', marginBottom: '8px' }}>Description</h2>
                <p style={{ color: '#4b5563', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>{job.description}</p>
              </div>
            </div>

            {/* Skills */}
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
              <h2 style={{ fontWeight: 700, color: '#111827', fontSize: '14px', marginBottom: '12px' }}>Required Skills</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {skillList.map(skill => (
                  <span key={skill} style={{
                    background: '#eef2ff', color: '#4f46e5',
                    fontSize: '13px', padding: '5px 14px', borderRadius: '8px', fontWeight: 500,
                  }}>{skill}</span>
                ))}
              </div>
            </div>

            {/* Apply Form */}
            {showApplyForm && (
              <div style={{ background: '#fff', borderRadius: '16px', border: '2px solid #c7d2fe', padding: '24px' }}>
                <h2 style={{ fontWeight: 700, color: '#111827', fontSize: '14px', marginBottom: '16px' }}>Upload Resume</h2>

                {error && (
                  <div style={{
                    marginBottom: '14px', background: '#fef2f2', border: '1px solid #fecaca',
                    color: '#dc2626', fontSize: '13px', padding: '10px 14px', borderRadius: '10px',
                  }}>
                    {error}
                  </div>
                )}

                <input ref={fileRef} type="file" accept="application/pdf" onChange={handleFileChange} style={{ display: 'none' }} />

                <div
                  onClick={() => fileRef.current.click()}
                  onMouseEnter={() => setDropHover(true)}
                  onMouseLeave={() => setDropHover(false)}
                  style={{
                    border: `2px dashed ${dropHover ? '#6366f1' : '#d1d5db'}`,
                    borderRadius: '14px', padding: '36px 24px', textAlign: 'center',
                    cursor: 'pointer', background: dropHover ? '#eef2ff' : '#fafafa',
                    transition: 'all 0.15s',
                  }}
                >
                  {resumeFile ? (
                    <>
                      <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📄</div>
                      <p style={{ fontWeight: 600, color: '#374151', margin: '0 0 4px' }}>{resumeFile.name}</p>
                      <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0 }}>Click to change file</p>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📁</div>
                      <p style={{ fontWeight: 600, color: '#374151', margin: '0 0 4px' }}>Click to upload PDF</p>
                      <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0 }}>PDF files only, max 10MB</p>
                    </>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
                  <button
                    onClick={handleApply}
                    disabled={applying || !resumeFile}
                    style={{
                      flex: 1, background: applying || !resumeFile ? '#a5b4fc' : '#6366f1',
                      color: '#fff', border: 'none', padding: '12px', borderRadius: '10px',
                      fontWeight: 700, fontSize: '14px', cursor: applying || !resumeFile ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {applying ? 'Submitting…' : 'Submit Application'}
                  </button>
                  <button
                    onClick={() => setShowApplyForm(false)}
                    style={{
                      padding: '12px 18px', border: '1px solid #e5e7eb', borderRadius: '10px',
                      fontSize: '13px', color: '#4b5563', background: '#fff', cursor: 'pointer',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '80px' }}>
            {/* Apply CTA */}
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
              <div style={{ textAlign: 'center', marginBottom: '16px' }}>
                <p style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '4px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Application Deadline
                </p>
                <p style={{ fontWeight: 700, color: expired ? '#dc2626' : '#111827', fontSize: '14px', margin: 0 }}>
                  {new Date(job.expiry).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>

              {!currentUser ? (
                <Link to="/login" style={{
                  display: 'block', textAlign: 'center', background: '#6366f1', color: '#fff',
                  padding: '12px', borderRadius: '12px', textDecoration: 'none', fontWeight: 700, fontSize: '14px',
                }}>
                  Login to Apply
                </Link>
              ) : currentUser.role !== 'applicant' ? (
                <p style={{ textAlign: 'center', fontSize: '13px', color: '#6b7280', padding: '8px 0' }}>
                  Only applicants can apply to jobs.
                </p>
              ) : existingApp ? (
                <div style={{ textAlign: 'center' }}>
                  <span style={{
                    display: 'inline-block', fontSize: '13px', fontWeight: 700,
                    padding: '8px 16px', borderRadius: '12px',
                    ...(STATUS_STYLE[existingApp.status] || { bg: '#f3f4f6', text: '#374151' }),
                    background: (STATUS_STYLE[existingApp.status] || { bg: '#f3f4f6' }).bg,
                    color: (STATUS_STYLE[existingApp.status] || { text: '#374151' }).text,
                  }}>
                    ✓ Applied — {existingApp.status}
                  </span>
                  <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '8px' }}>
                    Applied on {new Date(existingApp.appliedAt).toLocaleDateString()}
                  </p>
                </div>
              ) : expired ? (
                <p style={{ textAlign: 'center', fontSize: '13px', color: '#dc2626', fontWeight: 600, padding: '8px 0' }}>
                  This job has expired
                </p>
              ) : job.blocked ? (
                <p style={{ textAlign: 'center', fontSize: '13px', color: '#f97316', fontWeight: 600, padding: '8px 0' }}>
                  This job posting is blocked
                </p>
              ) : (
                <button
                  onClick={() => { setShowApplyForm(true); setError(''); }}
                  style={{
                    width: '100%', background: '#6366f1', color: '#fff',
                    border: 'none', padding: '12px', borderRadius: '12px',
                    fontWeight: 700, fontSize: '14px', cursor: 'pointer',
                  }}
                >
                  Apply Now
                </button>
              )}
            </div>

            {/* Job Overview */}
            <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '24px' }}>
              <h3 style={{ fontWeight: 700, color: '#111827', fontSize: '13px', marginBottom: '14px' }}>Job Overview</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {overviewItems.map(item => (
                  <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: '#6b7280' }}>{item.label}</span>
                    <span style={{ color: '#111827', fontWeight: 600, textAlign: 'right', maxWidth: '55%' }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}