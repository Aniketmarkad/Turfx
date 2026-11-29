/** Reusable form validation. Each validator returns an error string, or '' when valid. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_RE = /^[6-9]\d{9}$/; // 10-digit Indian mobile number
const NAME_RE = /^[\p{L}][\p{L}\s.'-]*$/u;

export const PASSWORD_MIN_LENGTH = 8;
export const OTP_LENGTH = 6;

/** Keeps digits only. Used for the mobile field and the OTP boxes. */
export const digitsOnly = (s) => String(s ?? '').replace(/\D/g, '');

export const isEmail = (v) => EMAIL_RE.test(String(v ?? '').trim());
export const isMobile = (v) => MOBILE_RE.test(digitsOnly(v));

export const validators = {
  fullName(v) {
    const t = String(v ?? '').trim();
    if (!t) return 'Full name is required.';
    if (t.length < 2) return 'Full name must be at least 2 characters.';
    if (!NAME_RE.test(t)) return 'Full name can only contain letters, spaces, apostrophes, dots and hyphens.';
    return '';
  },
  mobileNumber(v) {
    const t = String(v ?? '').trim();
    if (!t) return 'Mobile number is required.';
    if (!isMobile(t)) return 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.';
    return '';
  },
  email(v) {
    const t = String(v ?? '').trim();
    if (!t) return 'Email address is required.';
    if (!isEmail(t)) return 'Enter a valid email address, e.g. name@example.com.';
    return '';
  },
  password(v) {
    if (!v) return 'Password is required.';
    if (v.length < PASSWORD_MIN_LENGTH) return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
    return '';
  },
  role(v) {
    return v === 'CUSTOMER' || v === 'OWNER' ? '' : 'Please choose an account type.';
  },
  emailOrMobile(v) {
    const t = String(v ?? '').trim();
    if (!t) return 'Enter your email address or mobile number.';
    if (!isEmail(t) && !isMobile(t)) return 'Enter a valid email address or 10-digit mobile number.';
    return '';
  },
  loginPassword(v) {
    return v ? '' : 'Password is required.';
  },
  otp(v) {
    const t = String(v ?? '');
    if (!t) return 'Enter the 6-digit code we emailed you.';
    if (!/^\d+$/.test(t)) return 'The code can only contain digits.';
    if (t.length !== OTP_LENGTH) return `The code must be exactly ${OTP_LENGTH} digits.`;
    return '';
  },
};

/** Run a set of validators; returns { field: message } containing only invalid fields. */
export function validateAll(values, fields) {
  const errors = {};
  fields.forEach((f) => {
    const msg = validators[f](values[f]);
    if (msg) errors[f] = msg;
  });
  return errors;
}

export const REGISTER_FIELDS = ['fullName', 'mobileNumber', 'email', 'password', 'role'];
export const LOGIN_FIELDS = ['emailOrMobile', 'loginPassword'];
