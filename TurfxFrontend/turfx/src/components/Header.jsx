import { useEffect, useState } from 'react';
import { Menu, X, Search } from 'lucide-react';
import Logo from './Logo';
import { useNavigate } from '../router';
import { ROUTES } from '../config/routes';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Sports', href: '#sports' },
  { label: 'Find a Turf', href: '#venues', highlight: true },
  { label: 'About Us', href: '#why' },
];

export default function Header() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Logo />

        <nav id="main-nav" className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={close}
              className={item.highlight ? 'btn btn--primary btn--sm nav__cta' : 'nav__link'}
            >
              {item.highlight && <Search size={16} aria-hidden="true" />}
              {item.label}
            </a>
          ))}
          <div className="nav__auth nav__auth--mobile">
            <button className="btn btn--ghost btn--sm" onClick={() => { close(); navigate(ROUTES.LOGIN); }}>Login</button>
            <button className="btn btn--outline btn--sm" onClick={() => { close(); navigate(ROUTES.REGISTER); }}>Register</button>
          </div>
        </nav>

        <div className="nav__auth nav__auth--desktop">
          <button className="btn btn--ghost btn--sm" onClick={() => navigate(ROUTES.LOGIN)}>Login</button>
          <button className="btn btn--outline btn--sm" onClick={() => navigate(ROUTES.REGISTER)}>Register</button>
        </div>

        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
