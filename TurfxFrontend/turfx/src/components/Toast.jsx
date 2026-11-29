import { useEffect } from 'react';
import { Info, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return undefined;
    const t = setTimeout(onClose, 4500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <Info size={18} aria-hidden="true" />
      <span>{message}</span>
      <button onClick={onClose} aria-label="Dismiss message"><X size={16} /></button>
    </div>
  );
}
