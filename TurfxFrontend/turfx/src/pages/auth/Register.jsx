import { useEffect, useRef, useState } from 'react';
import { Loader2, Lock, Mail, Phone, Store, User, UserRound } from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import Alert from '../../components/auth/Alert';
import { PasswordField, TextField } from '../../components/auth/FormField';
import { Link, useNavigate } from '../../router';
import { ROLES, ROUTES } from '../../config/routes';
import { OTP_VALIDITY_MS } from '../../config/auth';
import { registerUser } from '../../services/authService';
import { REGISTER_FIELDS, digitsOnly, validateAll, validators } from '../../utils/validation';
import { duplicateField, isRegistrationPending } from '../../utils/errors';

const INITIAL = { fullName: '', mobileNumber: '', email: '', password: '', role: '' };
const ROLE_OPTIONS = [
  { value: ROLES.CUSTOMER, label: 'Customer', hint: 'Book turfs & courts', icon: UserRound },
  { value: ROLES.OWNER, label: 'Owner', hint: 'List & manage venues', icon: Store },
];

export default function Register() {
  const navigate = useNavigate();
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [pendingEmail, setPendingEmail] = useState(''); // set when backend says registration is already pending
  const inFlight = useRef(false);
  const focusAfter = useRef(null); // inputs are disabled while submitting, so focus once they are enabled again

  useEffect(() => {
    if (!submitting && focusAfter.current) {
      document.getElementById(focusAfter.current)?.focus();
      focusAfter.current = null;
    }
  }, [submitting]);

  const setField = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    // re-validate live only after a field has already shown an error
    if (errors[name]) setErrors((e) => ({ ...e, [name]: validators[name](value) }));
    if (formError) setFormError('');
    if (pendingEmail) setPendingEmail('');
  };

  const handleBlur = (name) => {
    if (values[name] === '' && !errors[name]) return; // don't nag on an untouched empty field
    setErrors((e) => ({ ...e, [name]: validators[name](values[name]) }));
  };

  const focusFirstInvalid = (errs) => {
    const first = REGISTER_FIELDS.find((f) => errs[f]);
    if (!first) return;
    const el = first === 'role' ? document.querySelector('input[name="role"]') : document.getElementById(first);
    el?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return; // blocks double-clicks / Enter-spam
    setFormError('');
    setPendingEmail('');

    const found = validateAll(values, REGISTER_FIELDS);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirstInvalid(found);
      return;
    }

    const payload = {
      fullName: values.fullName.trim(),
      mobileNumber: digitsOnly(values.mobileNumber),
      email: values.email.trim(),
      password: values.password, // sent to the backend only; never stored in the browser
      role: values.role, // 'CUSTOMER' | 'OWNER'
    };

    inFlight.current = true;
    setSubmitting(true);
    try {
      const { message } = await registerUser(payload);
      navigate(ROUTES.VERIFY_EMAIL, {
        state: { email: payload.email, message, expiresAt: Date.now() + OTP_VALIDITY_MS },
      });
      return; // component unmounts; no state updates after this
    } catch (err) {
      const field = duplicateField(err);
      if (field) {
        setErrors((cur) => ({ ...cur, [field]: err.message }));
        focusAfter.current = field;
      } else {
        setFormError(err.message);
        if (isRegistrationPending(err)) setPendingEmail(payload.email);
      }
    }
    inFlight.current = false;
    setSubmitting(false);
  };

  return (
    <AuthLayout labelledBy="register-title" width="lg">
      <header className="auth-head">
        <h1 id="register-title">Create Your Account</h1>
        <p>Join Turfx and get closer to your game.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <Alert type="error">
          {formError}
          {pendingEmail && (
            <>
              {' '}
              <Link
                to={ROUTES.VERIFY_EMAIL}
                state={{ email: pendingEmail, resumed: true }}
                className="auth-link"
              >
                Enter your verification code
              </Link>
            </>
          )}
        </Alert>

        <TextField
          id="fullName" label="Full Name" icon={User} type="text" autoComplete="name" placeholder="Rahul Patil"
          value={values.fullName} error={errors.fullName} disabled={submitting}
          onChange={(e) => setField('fullName', e.target.value)} onBlur={() => handleBlur('fullName')}
        />
        <TextField
          id="mobileNumber" label="Mobile Number" icon={Phone} type="tel" inputMode="numeric" autoComplete="tel-national"
          placeholder="9876543210" maxLength={10}
          value={values.mobileNumber} error={errors.mobileNumber} disabled={submitting}
          onChange={(e) => setField('mobileNumber', digitsOnly(e.target.value))} onBlur={() => handleBlur('mobileNumber')}
        />
        <TextField
          id="email" label="Email Address" icon={Mail} type="email" autoComplete="email" placeholder="rahul@gmail.com"
          value={values.email} error={errors.email} disabled={submitting}
          onChange={(e) => setField('email', e.target.value)} onBlur={() => handleBlur('email')}
        />
        <PasswordField
          id="password" label="Password" icon={Lock} autoComplete="new-password" placeholder="At least 8 characters"
          value={values.password} error={errors.password} disabled={submitting}
          onChange={(e) => setField('password', e.target.value)} onBlur={() => handleBlur('password')}
        />

        <fieldset className="auth-field auth-role" disabled={submitting} aria-describedby={errors.role ? 'role-error' : undefined}>
          <legend className="auth-label">Account Type</legend>
          <div className="auth-role__grid">
            {ROLE_OPTIONS.map(({ value, label, hint, icon: Icon }) => (
              <label key={value} className="auth-role__option">
                <input
                  type="radio" name="role" value={value} checked={values.role === value}
                  onChange={() => setField('role', value)}
                />
                <span className="auth-role__card">
                  <Icon size={20} aria-hidden="true" />
                  <span>
                    <strong>{label}</strong>
                    <small>{hint}</small>
                  </span>
                </span>
              </label>
            ))}
          </div>
          {errors.role && <p id="role-error" className="auth-field__error">{errors.role}</p>}
        </fieldset>

        <button type="submit" className="btn btn--primary btn--lg auth-submit" disabled={submitting}>
          {submitting ? (<><Loader2 size={18} className="spin" aria-hidden="true" /> Sending code…</>) : 'Verify Email'}
        </button>
      </form>

      <p className="auth-foot">
        Already have an account? <Link to={ROUTES.LOGIN} className="auth-link">Login</Link>
      </p>
    </AuthLayout>
  );
}
