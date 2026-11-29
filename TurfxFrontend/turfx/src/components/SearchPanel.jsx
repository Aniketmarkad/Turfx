import { useState } from 'react';
import { MapPin, Trophy, CalendarDays, Clock, Search } from 'lucide-react';
import { SPORTS, TIME_SLOTS } from '../data/sports';

const todayISO = () => {
  const d = new Date();
  const off = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - off).toISOString().slice(0, 10);
};

export default function SearchPanel({ sport, onSportChange, onSearch }) {
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onSearch({ location: location.trim(), sport, date, time });
  };

  return (
    <div className="search-wrap" id="search">
      <form className="search container" onSubmit={submit} aria-label="Search venues">
        <label className="field">
          <span className="field__label"><MapPin size={15} aria-hidden="true" /> Location</span>
          <input
            type="text"
            placeholder="Area, venue or landmark"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span className="field__label"><Trophy size={15} aria-hidden="true" /> Sport</span>
          <select value={sport} onChange={(e) => onSportChange(e.target.value)}>
            <option value="">All sports</option>
            {SPORTS.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label"><CalendarDays size={15} aria-hidden="true" /> Date</span>
          <input type="date" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} />
        </label>

        <label className="field">
          <span className="field__label"><Clock size={15} aria-hidden="true" /> Time</span>
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="">Any time</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <button type="submit" className="btn btn--primary btn--lg search__submit">
          <Search size={20} aria-hidden="true" /> Find Venues
        </button>
      </form>
    </div>
  );
}
