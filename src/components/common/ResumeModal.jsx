export default function ResumeModal({ resumeData, resumeName, applicantName, onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
      zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px',
    }}>
      <div style={{
        background: '#fff', borderRadius: '20px', boxShadow: '0 25px 60px rgba(0,0,0,0.25)',
        width: '100%', maxWidth: '900px', height: '90vh',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 24px', borderBottom: '1px solid #e5e7eb', background: '#f8fafc',
          flexShrink: 0,
        }}>
          <div>
            <h2 style={{ fontWeight: 800, color: '#111827', fontSize: '1rem', margin: 0 }}>Resume Preview</h2>
            {applicantName && (
              <p style={{ color: '#64748b', fontSize: '13px', margin: '2px 0 0' }}>
                {applicantName} — {resumeName || 'resume.pdf'}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              width: '36px', height: '36px', borderRadius: '50%',
              border: 'none', background: '#e5e7eb', color: '#374151',
              fontWeight: 700, fontSize: '14px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >✕</button>
        </div>

        {/* PDF Viewer */}
        <div style={{ flex: 1, overflow: 'hidden', background: '#e5e7eb' }}>
          {resumeData ? (
            <iframe
              src={resumeData}
              style={{ width: '100%', height: '100%', border: 'none' }}
              title="Resume Preview"
            />
          ) : (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', height: '100%', gap: '16px', color: '#9ca3af',
            }}>
              <div style={{
                width: '64px', height: '64px', background: '#e5e7eb', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem',
              }}>📄</div>
              <p style={{ fontWeight: 600, margin: 0 }}>No resume uploaded yet</p>
              <p style={{ fontSize: '13px', margin: 0 }}>The applicant has not uploaded a resume.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}