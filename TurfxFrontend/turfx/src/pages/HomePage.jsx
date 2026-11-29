import { useCallback, useMemo, useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import SportsSection from '../components/SportsSection';
import VenuesSection from '../components/VenuesSection';
import WhyChoose from '../components/WhyChoose';
import Footer from '../components/Footer';
import Toast from '../components/Toast';
import { VENUES } from '../data/venues';

const scrollToId = (id) => {
  // wait a tick so React has rendered the filtered list first
  setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
};

export default function HomePage() {
  const [sport, setSport] = useState('');
  const [search, setSearch] = useState(null); // last submitted search { location, sport, date, time }
  const [notice, setNotice] = useState('');
  const closeNotice = useCallback(() => setNotice(''), []);

  const venues = useMemo(() => {
    const q = (search?.location || '').toLowerCase();
    return VENUES.filter(
      (v) =>
        (!sport || v.sport === sport) &&
        (!q || `${v.name} ${v.location}`.toLowerCase().includes(q))
    );
  }, [sport, search]);

  const handleSearch = (values) => {
    setSearch(values);
    setSport(values.sport);
    scrollToId('venues');
  };

  const handleSelectSport = (id) => {
    // clicking the active card again clears the filter
    setSport((cur) => (cur === id ? '' : id));
    setSearch((s) => (s ? { ...s, sport: id } : s));
    scrollToId('venues');
  };

  const clearFilters = () => {
    setSport('');
    setSearch(null);
  };

  return (
    <>
      <a href="#venues" className="skip-link">Skip to venues</a>
      <Header onNotice={setNotice} />
      <main>
        <Hero sport={sport} onSportChange={setSport} onSearch={handleSearch} />
        <SportsSection
          sport={sport}
          onSelect={handleSelectSport}
          onExploreAll={clearFilters}
        />
        <VenuesSection
          venues={venues}
          search={search}
          onClear={clearFilters}
          onNotice={setNotice}
        />
        <WhyChoose />
      </main>
      <Footer onSelectSport={(id) => { setSport(id); }} />
      <Toast message={notice} onClose={closeNotice} />
    </>
  );
}
