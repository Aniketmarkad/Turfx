import { useRef } from 'react';
import { OTP_LENGTH, digitsOnly } from '../../utils/validation';

/**
 * Six separate digit boxes. Supports typing, backspace, arrow keys and pasting a full code.
 * `value` is a string of up to 6 digits; the parent owns the state.
 */
export default function OtpInput({ value, onChange, disabled = false, invalid = false, describedBy }) {
  const refs = useRef([]);
  const digits = Array.from({ length: OTP_LENGTH }, (_, i) => value[i] ?? '');

  const focusBox = (i) => {
    const el = refs.current[Math.max(0, Math.min(OTP_LENGTH - 1, i))];
    el?.focus();
    el?.select();
  };

  const setAt = (i, d) => {
    const next = digits.slice();
    next[i] = d;
    onChange(next.join('').slice(0, OTP_LENGTH));
  };

  const handleChange = (i, e) => {
    const entered = digitsOnly(e.target.value);
    if (!entered) {
      setAt(i, '');
      return;
    }
    if (entered.length > 1) {
      // autofill / multi-char input: spread across boxes starting at i
      const merged = (value.slice(0, i) + entered).slice(0, OTP_LENGTH);
      onChange(merged);
      focusBox(Math.min(merged.length, OTP_LENGTH - 1));
      return;
    }
    setAt(i, entered);
    if (i < OTP_LENGTH - 1) focusBox(i + 1);
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace') {
      if (digits[i]) {
        setAt(i, '');
      } else if (i > 0) {
        e.preventDefault();
        setAt(i - 1, '');
        focusBox(i - 1);
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      focusBox(i - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      focusBox(i + 1);
    }
  };

  const handlePaste = (e) => {
    const pasted = digitsOnly(e.clipboardData.getData('text')).slice(0, OTP_LENGTH);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    focusBox(Math.min(pasted.length, OTP_LENGTH - 1));
  };

  return (
    <div className="otp" role="group" aria-label="6-digit verification code" aria-describedby={describedBy}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          id={`otp-${i}`}
          className={`otp__box ${invalid ? 'otp__box--invalid' : ''}`}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={i === 0 ? OTP_LENGTH : 1}
          value={d}
          disabled={disabled}
          aria-label={`Digit ${i + 1} of ${OTP_LENGTH}`}
          aria-invalid={invalid ? 'true' : 'false'}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}
