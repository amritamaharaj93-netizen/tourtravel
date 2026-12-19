import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();
  if (!toasts.length) return null;

  return (
    <div
      className="position-fixed top-0 end-0 p-3 d-flex flex-column gap-2"
      style={{ zIndex: 1080, maxWidth: '380px', width: '100%' }}
    >
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isInfo = toast.type === 'info';
        const bg = isError ? '#9B1C1C' : isInfo ? '#102A43' : '#0E8A83';
        const Icon = isError ? AlertCircle : isInfo ? Info : CheckCircle2;

        return (
          <div
            key={toast.id}
            className="text-white rounded-4 shadow-lg px-3 py-3 d-flex align-items-start gap-2 animate-fade-up"
            style={{ backgroundColor: bg }}
            role="alert"
          >
            <Icon size={20} className="flex-shrink-0 mt-1" />
            <div className="flex-grow-1 small fw-medium">{toast.message}</div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="btn btn-sm text-white p-0 border-0 opacity-75"
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
