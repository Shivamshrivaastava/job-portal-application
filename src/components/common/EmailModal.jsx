const STATUS_STYLE = {
  Shortlisted:          { bg: '#dbeafe', text: '#1e40af' },
  'Interview Scheduled':{ bg: '#fef9c3', text: '#92400e' },
  Rejected:             { bg: '#fee2e2', text: '#991b1b' },
  Selected:             { bg: '#d1fae5', text: '#065f46' },
};

export default function EmailModal({ data, onClose }) {
  if (!data) return null;
  const sc = STATUS_STYLE[data.status] || { bg: '#f3f4f6', text: '#374151' };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
      zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px',
    }}>
      <div style={{
        background: '#fff', borderRadius: '20px', boxShadow: '0 25px 60px rgba(0,0,0,0.2)',
        maxWidth: '520px', width: '100%', overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          background: '#ecfdf5', borderBottom: '1px solid #6ee7b7',
          padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          <div style={{
            width: '42px', height: '42px', background: '#10b981', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: '18px', fontWeight: 800, flexShrink: 0,
          }}>✓</div>
          <div>
            <h2 style={{ fontWeight: 800, color: '#065f46', fontSize: '1rem', margin: 0 }}>Email Sent Successfully</h2>
            <p style={{ color: '#059669', fontSize: '13px', margin: '2px 0 0' }}>Notification delivered to applicant</p>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', fontSize: '13px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ color: '#6b7280', fontWeight: 600, width: '60px', flexShrink: 0 }}>To:</span>
              <span style={{ color: '#111827' }}>{data.to}</span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ color: '#6b7280', fontWeight: 600, width: '60px', flexShrink: 0 }}>Subject:</span>
              <span style={{ color: '#111827', fontWeight: 600 }}>{data.subject}</span>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ color: '#6b7280', fontWeight: 600, width: '60px', flexShrink: 0 }}>Status:</span>
              <span style={{
                fontSize: '11px', padding: '2px 10px', borderRadius: '999px', fontWeight: 600,
                background: sc.bg, color: sc.text,
              }}>{data.status}</span>
            </div>
          </div>

          <div style={{
            background: '#f8fafc', borderRadius: '12px', padding: '16px',
            border: '1px solid #e5e7eb', marginBottom: '14px',
          }}>
            <p style={{ fontSize: '11px', color: '#9ca3af', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
              Email Body
            </p>
            <pre style={{ fontSize: '13px', color: '#374151', whiteSpace: 'pre-wrap', fontFamily: 'inherit', lineHeight: 1.6, margin: 0 }}>
              {data.body}
            </pre>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: '#faf5ff', border: '1px solid #e9d5ff',
            borderRadius: '12px', padding: '12px 16px', marginBottom: '20px',
          }}>
            <span style={{ fontSize: '1.2rem' }}>📱</span>
            <div>
              <p style={{ color: '#7c3aed', fontWeight: 700, fontSize: '13px', margin: 0 }}>SMS Also Sent</p>
              <p style={{ color: '#9333ea', fontSize: '12px', margin: '2px 0 0' }}>Short text notification delivered to candidate's phone</p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width: '100%', background: '#1e293b', color: '#fff',
              border: 'none', padding: '12px', borderRadius: '12px',
              fontWeight: 700, fontSize: '14px', cursor: 'pointer',
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}