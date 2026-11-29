import { ArrowRight } from 'lucide-react';
import SportCard from './SportCard';
import { SPORTS } from '../data/sports';

export default function SportsSection({ sport, onSelect, onExploreAll }) {
  return (
    <section className="section" id="sports">
      <div className="container">
        <div className="section__head">
          <div>
            <h2 className="section__title">Explore Sports</h2>
            <p className="section__sub">Pick a sport and we’ll show the venues that host it.</p>
          </div>
          <a href="#venues" className="link-arrow" onClick={onExploreAll}>
            Explore All Sports <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="sports-grid">
          {SPORTS.map((s) => (
            <SportCard key={s.id} sport={s} active={sport === s.id} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </section>
  );
}
