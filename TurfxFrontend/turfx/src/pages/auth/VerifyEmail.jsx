import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Clock, Loader2, Mail, RotateCw } from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import Alert from '../../components/auth/Alert';
import OtpInput from '../../components/auth/OtpInput';
import { Link, Redirect, useLocation, useNavigate, useReplaceState } from '../../router';
import { ROUTES } from '../../config/routes';
import { resendOtp, verifyEmailOtp } from '../../services/authService';
import { validators } from '../../utils/validation';
import { isOtpExpired } from '../../utils/errors';
import { OTP_VALIDITY_MS } from '../../config/auth';

const REDIRECT_DELAY_MS = 2200;

const formatClock = (ms) => {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};

export default function VerifyEmail() {
  const { state } = useLocation();
  const email = state?.email;
  // Landing here without an email (e.g. typed the URL) means there is no registration to verify.
  if (!email) return <Redirect to={ROUTES.REGISTER} />;
  return <VerifyEmailForm email={email} state={state} />;
}

function VerifyEmailForm({ email, state }) {
  const navigate = useNavigate();
  const replaceState = useReplaceState();

  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [expired, setExpired] = useState(false); // backend said the code expired
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(state?.message ?? '');
  const [verified, setVerified] = useState(false);
  const inFlight = useRef(false); // one request (verify OR resend) at a time
  const focusFirstBox = useRef(false); // boxes are disabled during a request; focus once re-enabled

  // Countdown. `expiresAt` lives in history.state so it survives a refresh; null = resumed, timer unknown.
  const expiresAt = typeof state?.expiresAt === 'number' ? state.expiresAt : null;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!expiresAt || verified) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [expiresAt, verified]);
  const remaining = expiresAt ? Math.max(0, expiresAt - now) : null;
  const timerDone = remaining === 0;

  const busy = verifying || resending;
  useEffect(() => {
    if (!busy && focusFirstBox.current) {
      focusFirstBox.current = false;
      document.getElementById('otp-0')?.focus();
    }
  }, [busy]);

  // Redirect to Login only after the backend has confirmed verification.
  useEffect(() => {
    if (!verified) return undefined;
    const id = setTimeout(
      () => navigate(ROUTES.LOGIN, { replace: true, state: { registered: true, email } }),
      REDIRECT_DELAY_MS
    );
    return () => clearTimeout(id);
  }, [verified, navigate, email]);

  const handleOtpChange = (next) => {
    setOtp(next);
    if (otpError) setOtpError('');
    if (error) setError('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;

    const problem = validators.otp(otp);
    setOtpError(problem);
    if (problem) {
      document.getElementById(`otp-${Math.min(otp.length, 5)}`)?.focus();
      return;
    }

    setError('');
    setNotice('');
    inFlight.current = true;
    setVerifying(true);
    try {
      const { message } = await verifyEmailOtp({ email, otp });
      setNotice(message);
      setVerified(true);
      return;
    } catch (err) {
      if (isOtpExpired(err)) setExpired(true);
      setError(err.message); // stay on this page; email and entered digits are kept
      focusFirstBox.current = true;
    }
    inFlight.current = false;
    setVerifying(false);
  };

  const handleResend = async () => {
    if (inFlight.current) return;
    setError('');
    setNotice('');
    setOtpError('');
    inFlight.current = true;
    setResending(true);
    try {
      const { message } = await resendOtp({ email });
      // Countdown restarts only after the backend confirms a new code was sent.
      replaceState({ ...state, expiresAt: Date.now() + OTP_VALIDITY_MS, resumed: false });
      setNow(Date.now());
      setExpired(false);
      setOtp('');
      setNotice(message);
      focusFirstBox.current = true;
    } catch (err) {
      setError(err.message); // countdown deliberately untouched
      focusFirstBox.current = true;
    }
    inFlight.current = false;
    setResending(false);
  };

  if (verified) {
    return (
      <AuthLayout labelledBy="verify-title">
        <div className="auth-success" role="status">
          <CheckCircle2 size={56} aria-hidden="true" />
          <h1 id="verify-title">Registration successful!</h1>
          <p>{notice || 'Your email is verified and your account has been created.'}</p>
          <p className="auth-muted">Taking you to the login page…</p>
          <Link to={ROUTES.LOGIN} replace state={{ registered: true, email }} className="btn btn--primary btn--lg auth-submit">
            Go to Login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  const showExpired = expired || timerDone;

  return (
    <AuthLayout labelledBy="verify-title">
      <header className="auth-head">
        <h1 id="verify-title">Verify Your Email</h1>
        <p>We've sent a 6-digit verification code to your email address.</p>
        <p className="auth-email"><Mail size={16} aria-hidden="true" /> <strong>{email}</strong></p>
      </header>

      <form className="auth-form" onSubmit={handleRegister} noValidate>
        <Alert type="error">{error}</Alert>
        <Alert type="success">{notice}</Alert>

        <OtpInput value={otp} onChange={handleOtpChange} disabled={busy} invalid={Boolean(otpError || error)} describedBy={otpError ? 'otp-error' : undefined} />
        {otpError && <p id="otp-error" className="auth-field__error auth-field__error--center" role="alert">{otpError}</p>}

        {showExpired ? (
          <p className="otp-timer otp-timer--expired" role="status">
            <Clock size={16} aria-hidden="true" /> This code has expired. Please resend a new one.
          </p>
        ) : remaining !== null ? (
          <p className="otp-timer" aria-live="off">
            <Clock size={16} aria-hidden="true" /> Code expires in <strong>{formatClock(remaining)}</strong>
          </p>
        ) : (
          <p className="otp-timer">
            <Clock size={16} aria-hidden="true" /> Enter the code from your email, or resend a new one if it has expired.
          </p>
        )}

        <div className="otp-actions">
          <button type="button" className="btn btn--outline btn--lg" onClick={handleResend} disabled={busy}>
            {resending ? (<><Loader2 size={18} className="spin" aria-hidden="true" /> Sending…</>) : (<><RotateCw size={17} aria-hidden="true" /> Resend OTP</>)}
          </button>
          <button type="submit" className="btn btn--primary btn--lg" disabled={busy}>
            {verifying ? (<><Loader2 size={18} className="spin" aria-hidden="true" /> Verifying…</>) : 'Register'}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
