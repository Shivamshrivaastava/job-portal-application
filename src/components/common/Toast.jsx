const TYPE_STYLE = {
  success: { bg: '#16a34a', icon: '✓' },
  error:   { bg: '#dc2626', icon: '✕' },
  sms:     { bg: '#7c3aed', icon: '📱' },
  info:    { bg: '#2563eb', icon: 'ℹ' },
};

export default function Toast({ toast }) {
  const ts = TYPE_STYLE[toast.type] || TYPE_STYLE.success;

  return (
    <div style={{
      position: 'fixed', top: '16px', right: '16px', zIndex: 60,
      animation: 'slideIn 0.2s ease-out',
    }}>
      <div style={{
        background: ts.bg, color: '#fff',
        padding: '12px 18px', borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        display: 'flex', alignItems: 'center', gap: '10px',
        maxWidth: '340px', fontSize: '13px', fontWeight: 600,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}>
        <span style={{ fontSize: '16px', flexShrink: 0 }}>{ts.icon}</span>
        <span>{toast.message}</span>
      </div>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}