import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from '../../router';
import { ROUTES } from '../../config/routes';
import { HERO_PHOTOS } from '../../data/sports';

// Same four action photos and focal points as the homepage hero.
const PANELS = [
  { srcs: HERO_PHOTOS.cricket, alt: 'Cricketer batting in action', pos: '75% 50%' },
  { srcs: HERO_PHOTOS.football, alt: 'Footballer striking the ball', pos: '50% 50%' },
  { srcs: HERO_PHOTOS.badminton, alt: 'Badminton player mid-smash', pos: '65% 40%' },
  { srcs: HERO_PHOTOS.volleyball, alt: 'Volleyball players at the net', pos: '40% 50%' },
];

/** Tries each candidate URL in turn, then falls back to the branded green panel. */
function BackdropImage({ srcs, pos }) {
  const [i, setI] = useState(0);
  if (i >= srcs.length) return <div className="img-fallback hero__img" />;
  return (
    <img
      className="hero__img"
      src={srcs[i]}
      alt=""
      style={{ objectPosition: pos }}
      decoding="async"
      onError={() => setI((n) => n + 1)}
    />
  );
}

/**
 * Shared shell for Register, Verify Email, Login and the dashboard placeholders:
 * sports photo backdrop (same classes as the homepage hero), white card, Turfx logo.
 */
export default function AuthLayout({ children, labelledBy, width = 'md' }) {
  return (
    <div className="auth-page">
      <div className="hero__collage" aria-hidden="true">
        {PANELS.map((p, i) => (
          <div className="hero__panel" key={p.alt} style={{ '--i': i }}>
            <BackdropImage srcs={p.srcs} pos={p.pos} />
          </div>
        ))}
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <Link to={ROUTES.HOME} className="btn btn--glass btn--sm auth-back">
        <ArrowLeft size={16} aria-hidden="true" /> Back to home
      </Link>

      <main className="auth-main">
        <section className={`auth-card auth-card--${width}`} aria-labelledby={labelledBy}>
          <Link to={ROUTES.HOME} className="logo auth-logo" aria-label="TurfX home">
            <img className="logo__img" src="/turfx-logo.png" alt="TurfX — Play, Book, Enjoy" width="420" height="370" decoding="async" />
          </Link>
          {children}
        </section>
      </main>
    </div>
  );
}
