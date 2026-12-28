import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function ToastContainer({ toasts }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast-item">
          {t.type === 'error' ? (
            <AlertCircle size={16} color="#dc2626" />
          ) : (
            <CheckCircle2 size={16} color="#0d9488" />
          )}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
