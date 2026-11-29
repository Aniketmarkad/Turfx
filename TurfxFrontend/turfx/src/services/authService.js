/**
 * Authentication API calls. UI components import from here and never call fetch directly.
 *
 * Backend contract (Spring Boot):
 *   POST /api/users/register     RegisterRequest        -> String
 *   POST /api/users/verify-email VerifyEmailOtpRequest  -> String
 *   POST /api/users/resend-otp   ResendOtpRequest       -> String
 *   POST /api/users/login        LoginRequest           -> LoginResponse { message, userId, fullName, role }
 */
import { ApiError, API_FALLBACK_MESSAGES, post, sanitizeMessage } from './api';
import { isKnownRole } from '../config/routes';

const ENDPOINTS = {
  register: '/api/users/register',
  verifyEmail: '/api/users/verify-email',
  resendOtp: '/api/users/resend-otp',
  login: '/api/users/login',
};

/** The three OTP endpoints answer with a plain String (or, defensively, JSON with a message). */
const toMessage = (data, fallback) => {
  const text = typeof data === 'string' ? data : data?.message;
  return sanitizeMessage(text) ?? fallback;
};

export async function registerUser({ fullName, mobileNumber, email, password, role }) {
  const data = await post(ENDPOINTS.register, { fullName, mobileNumber, email, password, role });
  return { message: toMessage(data, 'A 6-digit verification code has been sent to your email.') };
}

export async function verifyEmailOtp({ email, otp }) {
  const data = await post(ENDPOINTS.verifyEmail, { email, otp });
  return { message: toMessage(data, 'Email verified. Your account has been created.') };
}

export async function resendOtp({ email }) {
  const data = await post(ENDPOINTS.resendOtp, { email });
  return { message: toMessage(data, 'A new verification code has been sent to your email.') };
}

/** @returns {Promise<{message: string, userId: number, fullName: string, role: 'CUSTOMER'|'OWNER'}>} */
export async function loginUser({ emailOrMobile, password }) {
  const data = await post(ENDPOINTS.login, { emailOrMobile, password });

  const valid =
    data && typeof data === 'object' && data.userId != null && typeof data.fullName === 'string' && isKnownRole(data.role);
  if (!valid) {
    if (import.meta.env.DEV) console.warn('[auth] Unexpected LoginResponse shape:', data);
    throw new ApiError(API_FALLBACK_MESSAGES.unexpected, { kind: 'response', details: data });
  }
  return { message: sanitizeMessage(data.message) ?? 'Login successful', userId: data.userId, fullName: data.fullName, role: data.role };
}
