import SafeImage from './SafeImage';

export default function SportCard({ sport, active, onSelect }) {
  const Icon = sport.icon;
  return (
    <button
      type="button"
      className={`sport-card ${active ? 'sport-card--active' : ''}`}
      onClick={() => onSelect(sport.id)}
      aria-pressed={active}
      aria-label={`${sport.name} — show ${sport.name} venues`}
    >
      <SafeImage
        src={sport.image}
        alt=""
        className="sport-card__img"
        fallback={<Icon size={56} strokeWidth={1.4} />}
      />
      <span className="sport-card__shade" aria-hidden="true" />
      <span className="sport-card__icon"><Icon size={22} aria-hidden="true" /></span>
      <span className="sport-card__text">
        <strong>{sport.name}</strong>
        <small>{sport.tagline}</small>
      </span>
    </button>
  );
}
