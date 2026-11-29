/**
 * Classify backend errors by their (already sanitised) message so pages can react.
 * The backend currently signals these cases through ErrorResponse.message text.
 */
const msg = (err) => String(err?.message ?? '');

export const isOtpExpired = (err) => /expir/i.test(msg(err));
export const isRegistrationPending = (err) => /pending/i.test(msg(err)) && !/no pending/i.test(msg(err));
export const isNetworkProblem = (err) => err?.kind === 'network' || err?.kind === 'timeout';

/** Which registration field (if any) a duplicate-account message refers to. */
export function duplicateField(err) {
  if (isRegistrationPending(err)) return null; // "already pending ... your email" is not a duplicate account
  const m = msg(err);
  if (!/(already|exist|registered|taken|in use)/i.test(m)) return null;
  if (/mobile|phone/i.test(m)) return 'mobileNumber';
  if (/e-?mail/i.test(m)) return 'email';
  return null;
}
