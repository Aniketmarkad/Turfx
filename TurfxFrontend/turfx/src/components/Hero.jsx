import { useState } from 'react';
import SafeImage from './SafeImage';
import SearchPanel from './SearchPanel';
import { HERO_PHOTOS, SPORTS } from '../data/sports';

/** Tries each candidate URL in turn, then falls back to the styled green panel. */
function FallbackImage({ srcs, alt, className, eager, pos }) {
  const [i, setI] = useState(0);
  if (i >= srcs.length) {
    return <div className={`img-fallback ${className}`} role="img" aria-label={alt} />;
  }
  return (
    <img
      className={className}
      src={srcs[i]}
      alt={alt}
      style={pos ? { objectPosition: pos } : undefined}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setI((n) => n + 1)}
    />
  );
}

// Left to right: four action photos that share one grid, so every panel is the same size.
// `pos` is the object-position focal point used to keep the athlete in frame when cropped.
const COLLAGE = [
  { srcs: HERO_PHOTOS.cricket, alt: 'Cricketer batting in action', pos: '75% 50%' },
  { srcs: HERO_PHOTOS.football, alt: 'Footballer striking the ball', pos: '50% 50%' },
  { srcs: HERO_PHOTOS.badminton, alt: 'Badminton player mid-smash', pos: '65% 40%' },
  { srcs: HERO_PHOTOS.volleyball, alt: 'Volleyball players at the net', pos: '40% 50%' },
];

export default function Hero({ sport, onSportChange, onSearch }) {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero__collage">
          {COLLAGE.map((c, i) => (
            <div className="hero__panel" key={c.alt} style={{ '--i': i }}>
              <FallbackImage srcs={c.srcs} alt={c.alt} className="hero__img" pos={c.pos} eager />
            </div>
          ))}
        </div>
        <div className="hero__overlay" aria-hidden="true" />
        <div className="hero__lines" aria-hidden="true">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
            <circle cx="980" cy="300" r="170" />
            <path d="M980 130v340M640 300h680" />
          </svg>
        </div>

        <div className="container hero__content">
          <span className="hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            Cricket · Football · Badminton &amp; more
          </span>
          <h1 className="hero__title">
            Your Game.<br />
            <span>Your Ground.</span>
          </h1>
          <p className="hero__sub">Discover, explore, and book the perfect sports venue near you.</p>


          <ul className="hero__sports" aria-label="Sports available">
            {SPORTS.map(({ id, name, icon: Icon }) => (
              <li key={id}><Icon size={15} aria-hidden="true" />{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <SearchPanel sport={sport} onSportChange={onSportChange} onSearch={onSearch} />
    </>
  );
}
