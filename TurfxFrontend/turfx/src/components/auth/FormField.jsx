import { useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

/** Labelled input with leading icon and an inline validation message. */
export function TextField({ id, label, icon: Icon, error, trailing, ...inputProps }) {
  const errId = `${id}-error`;
  return (
    <div className="auth-field">
      <label className="auth-label" htmlFor={id}>{label}</label>
      <div className={`auth-input ${error ? 'auth-input--invalid' : ''}`}>
        {Icon && <Icon size={18} aria-hidden="true" className="auth-input__icon" />}
        <input id={id} name={id} aria-invalid={error ? 'true' : 'false'} aria-describedby={error ? errId : undefined} {...inputProps} />
        {trailing}
      </div>
      {error && (
        <p id={errId} className="auth-field__error">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

/** TextField with a show/hide toggle. */
export function PasswordField(props) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      {...props}
      type={visible ? 'text' : 'password'}
      trailing={
        <button
          type="button"
          className="auth-input__toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        </button>
      }
    />
  );
}
