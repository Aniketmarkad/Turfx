import { useEffect, useRef, useState } from 'react';
import { Loader2, Lock, User } from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import Alert from '../../components/auth/Alert';
import { PasswordField, TextField } from '../../components/auth/FormField';
import { Link, useLocation, useNavigate } from '../../router';
import { ROUTES, dashboardPathForRole } from '../../config/routes';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../services/authService';
import { LOGIN_FIELDS, validateAll, validators } from '../../utils/validation';

export default function Login() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login } = useAuth();

  const justRegistered = Boolean(state?.registered);
  const [values, setValues] = useState({ emailOrMobile: state?.email ?? '', loginPassword: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const inFlight = useRef(false);
  const focusAfter = useRef(null);

  useEffect(() => {
    if (!submitting && focusAfter.current) {
      document.getElementById(focusAfter.current)?.focus();
      focusAfter.current = null;
    }
  }, [submitting]);

  const setField = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: validators[name](value) }));
    if (formError) setFormError('');
  };

  const handleBlur = (name) => {
    if (values[name] === '' && !errors[name]) return;
    setErrors((e) => ({ ...e, [name]: validators[name](values[name]) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;
    setFormError('');

    const found = validateAll(values, LOGIN_FIELDS);
    setErrors(found);
    const first = LOGIN_FIELDS.find((f) => found[f]);
    if (first) {
      document.getElementById(first === 'loginPassword' ? 'password' : first)?.focus();
      return;
    }

    inFlight.current = true;
    setSubmitting(true);
    try {
      const result = await loginUser({ emailOrMobile: values.emailOrMobile.trim(), password: values.loginPassword });
      login(result); // stores { userId, fullName, role } only
      navigate(dashboardPathForRole(result.role), { replace: true });
      return;
    } catch (err) {
      setFormError(err.message);
      focusAfter.current = 'password';
    }
    inFlight.current = false;
    setSubmitting(false);
  };

  return (
    <AuthLayout labelledBy="login-title">
      <header className="auth-head">
        <h1 id="login-title">Welcome Back!</h1>
        <p>Login to continue your Turfx journey.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {justRegistered && !formError && (
          <Alert type="success">Registration successful! Please log in to continue.</Alert>
        )}
        <Alert type="error">{formError}</Alert>

        <TextField
          id="emailOrMobile" label="Email or Mobile Number" icon={User} type="text" autoComplete="username"
          placeholder="rahul@gmail.com or 9876543210"
          value={values.emailOrMobile} error={errors.emailOrMobile} disabled={submitting}
          onChange={(e) => setField('emailOrMobile', e.target.value)} onBlur={() => handleBlur('emailOrMobile')}
        />
        <PasswordField
          id="password" label="Password" icon={Lock} autoComplete="current-password" placeholder="Enter your password"
          value={values.loginPassword} error={errors.loginPassword} disabled={submitting}
          onChange={(e) => setField('loginPassword', e.target.value)} onBlur={() => handleBlur('loginPassword')}
        />

        <button type="submit" className="btn btn--primary btn--lg auth-submit" disabled={submitting}>
          {submitting ? (<><Loader2 size={18} className="spin" aria-hidden="true" /> Logging in…</>) : 'Login'}
        </button>
      </form>

      <div className="auth-divider" role="separator"><span>OR</span></div>

      <p className="auth-foot auth-foot--plain">
        New to Turfx? <Link to={ROUTES.REGISTER} className="auth-link">Create an Account</Link>
      </p>
    </AuthLayout>
  );
}
