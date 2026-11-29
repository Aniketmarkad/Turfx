import { MapPin, Star, Trophy } from 'lucide-react';
import SafeImage from './SafeImage';

const inr = new Intl.NumberFormat('en-IN');

export default function VenueCard({ venue, onDetails, onBook }) {
  return (
    <article className="venue-card">
      <div className="venue-card__media">
        <SafeImage
          src={venue.image}
          alt={`${venue.name} — ${venue.sportLabel}`}
          className="venue-card__img"
          fallback={<Trophy size={48} strokeWidth={1.4} />}
        />
        <span className="venue-card__sport">{venue.sportLabel}</span>
        <span className="venue-card__sample">Sample</span>
      </div>

      <div className="venue-card__body">
        <div className="venue-card__top">
          <h3>{venue.name}</h3>
          <span className="rating" aria-label={`Rated ${venue.rating} out of 5`}>
            <Star size={15} fill="currentColor" aria-hidden="true" /> {venue.rating.toFixed(1)}
            <small>({venue.reviews})</small>
          </span>
        </div>

        <p className="venue-card__loc"><MapPin size={15} aria-hidden="true" /> {venue.location}</p>

        <p className="venue-card__price">
          <strong>₹{inr.format(venue.price)}</strong> <span>/ hour</span>
        </p>

        <div className="venue-card__actions">
          <button className="btn btn--outline btn--sm" onClick={() => onDetails(venue)}>View Details</button>
          <button className="btn btn--primary btn--sm" onClick={() => onBook(venue)}>Book Now</button>
        </div>
      </div>
    </article>
  );
}
