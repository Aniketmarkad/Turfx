import { Children } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

const ICONS = { error: AlertCircle, success: CheckCircle2, info: Info };

/** Inline status banner. `error` is announced assertively, the rest politely. */
export default function Alert({ type = 'info', children }) {
  // toArray drops null/undefined/booleans; also ignore empty strings
  if (!Children.toArray(children).some((c) => c !== '')) return null;
  const Icon = ICONS[type];
  return (
    <div className={`auth-alert auth-alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon size={18} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
