import { Info, SearchX } from 'lucide-react';
import VenueCard from './VenueCard';

export default function VenuesSection({ venues, search, onClear, onNotice }) {
  const summary = [
    search?.location && `“${search.location}”`,
    search?.date,
    search?.time,
  ].filter(Boolean).join(', ');

  return (
    <section className="section section--tint" id="venues">
      <div className="container">
        <div className="section__head">
          <div>
            <h2 className="section__title">Popular Venues</h2>
            <p className="section__sub">
              {summary ? `Showing results for ${summary}` : 'Well-loved grounds and courts, ready for your next game.'}
            </p>
          </div>
        </div>

        <p className="sample-note" role="note">
          <Info size={16} aria-hidden="true" />
          Sample data: these venues, prices and ratings are placeholders until real listings are connected.
        </p>

        {venues.length ? (
          <div className="venues-grid">
            {venues.map((v) => (
              <VenueCard
                key={v.id}
                venue={v}
                onDetails={(x) => onNotice(`Venue pages are coming soon. “${x.name}” is sample data.`)}
                onBook={(x) => onNotice(`Booking isn’t live yet. “${x.name}” is sample data, so nothing was reserved or charged.`)}
              />
            ))}
          </div>
        ) : (
          <div className="empty">
            <SearchX size={34} aria-hidden="true" />
            <h3>No venues match yet</h3>
            <p>Try a different area or sport, or clear your filters to see every sample venue.</p>
            <button className="btn btn--primary btn--sm" onClick={onClear}>Clear filters</button>
          </div>
        )}
      </div>
    </section>
  );
}
