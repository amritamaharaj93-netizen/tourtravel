import { Compass } from 'lucide-react';

export function Loader({ text = 'Curating your journey...', fullHeight = false }) {
  return (
    <div
      className={`d-flex flex-column align-items-center justify-content-center py-5 ${
        fullHeight ? 'min-vh-100' : ''
      }`}
    >
      <div
        className="d-flex align-items-center justify-content-center rounded-circle mb-3"
        style={{
          width: 56,
          height: 56,
          backgroundColor: 'rgba(14, 138, 131, 0.12)',
          color: '#0E8A83',
        }}
      >
        <Compass size={28} className="spinner-border-none" style={{ animation: 'spin 2.4s linear infinite' }} />
      </div>
      <p className="text-muted mb-0 fw-medium">{text}</p>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default Loader;
