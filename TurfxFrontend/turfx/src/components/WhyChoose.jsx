import { CalendarCheck, LayoutGrid, MapPinned } from 'lucide-react';

const BENEFITS = [
  {
    icon: CalendarCheck,
    title: 'Easy Online Booking',
    text: 'Pick a slot, see the hourly price, and lock in your game in a few taps — no phone calls, no waiting.',
  },
  {
    icon: LayoutGrid,
    title: 'Multiple Sports',
    text: 'Cricket, football, badminton, volleyball, pickleball, swimming and more, all in one place.',
  },
  {
    icon: MapPinned,
    title: 'Convenient Venue Search',
    text: 'Search by location, sport, date and time to find a ground that fits your plan and your budget.',
  },
];

export default function WhyChoose() {
  return (
    <section className="section" id="why">
      <div className="container why">
        <div className="why__intro">
          <h2 className="section__title">Why Choose Turfx</h2>
          <p className="section__sub">
            Turfx is built for players and teams who’d rather spend the evening playing than hunting for a free ground.
          </p>
          <a href="#search" className="btn btn--primary">Start your search</a>
        </div>

        <ul className="why__list">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <li className="benefit" key={title}>
              <span className="benefit__icon"><Icon size={26} aria-hidden="true" /></span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
