import { Mail, Phone, Facebook, Instagram, Twitter } from 'lucide-react';
import Logo from './Logo';
import { SPORTS } from '../data/sports';

export default function Footer({ onSelectSport }) {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Your Game. Your Ground. Turfx helps you find and book sports venues for every kind of player.</p>
          <div className="socials">
            <a href="#home" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#home" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#home" aria-label="Twitter"><Twitter size={18} /></a>
          </div>
        </div>

        <nav aria-label="About Us">
          <h4>About Us</h4>
          <ul>
            <li><a href="#why">Why Turfx</a></li>
            <li><a href="#why">Our mission</a></li>
            <li><a href="#home">Careers</a></li>
          </ul>
        </nav>

        <nav aria-label="Quick Links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#sports">Explore Sports</a></li>
            <li><a href="#venues">Find a Turf</a></li>
            <li><a href="#search">Search venues</a></li>
          </ul>
        </nav>

        <nav aria-label="Explore Sports">
          <h4>Explore Sports</h4>
          <ul>
            {SPORTS.map((s) => (
              <li key={s.id}>
                <a href="#venues" onClick={() => onSelectSport(s.id)}>{s.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4>Contact Us</h4>
          <ul className="footer__contact">
            <li>
              <Mail size={16} aria-hidden="true" />
              <span>Email: <a href="mailto:turfx2026@gmail.com">turfx2026@gmail.com</a></span>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <span>Phone: <a href="tel:+917276407600">7276407600</a></span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bar">
        <p>© {new Date().getFullYear()} Turfx. All rights reserved.</p>
        <p>Venue listings shown are sample data.</p>
      </div>
    </footer>
  );
}
