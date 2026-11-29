import { Trophy, Goal, Volleyball, Feather, CircleDot, Waves } from 'lucide-react';

// Unsplash image helper. If an image ever fails to load, <SafeImage> falls back to a green panel with the sport icon.
export const unsplash = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const IMAGES = {
  cricket: unsplash('photo-1540747913346-19e32dc3e97e'),
  football: unsplash('photo-1574629810360-7efbbe195018'),
  volleyball: unsplash('photo-1612872087720-bb876e2e67d1'),
  badminton: unsplash('photo-1626224583764-f87db24ac4ea'),
  pickleball: unsplash('photo-1554068865-24cecd4e34b8'),
  swimming: unsplash('photo-1530549387789-4c1017266635'),
  stadium: unsplash('photo-1489944440615-453fc2b6a9a9'),
};

// Hero-only action photos. Each sport lists candidates in order; the first that loads is used,
// otherwise the hero shows the branded green panel. IMAGES above is untouched, so the
// Explore Sports cards keep their existing photos.
// Hero panels are tall, so request a larger source to avoid upscaling blur (IMAGES elsewhere stay as-is).
const heroImg = (url) => url.replace(/w=[0-9]+/, 'w=1600');
const hero = (list) => list.map(heroImg);

export const HERO_PHOTOS = {
  cricket: hero([
    unsplash('photo-1531415074968-036ba1b575da', 900),
    unsplash('photo-1593341646782-e0b495cff86d', 900),
    unsplash('photo-1624526267942-ab0ff8a3e972', 900),
  ]),
  football: hero([
    unsplash('photo-1431324155629-1a6deb1dec8d', 900),
    unsplash('photo-1579952363873-27f3bade9f55', 900),
    IMAGES.football,
  ]),
  badminton: hero([
    IMAGES.badminton,
    unsplash('photo-1613918431703-aa50889e3be6', 900),
  ]),
  volleyball: hero([
    IMAGES.volleyball,
    unsplash('photo-1592656094267-764a45160876', 900),
  ]),
};

export const SPORTS = [
  { id: 'cricket', name: 'Cricket', tagline: 'Turf pitches & nets', icon: Trophy, image: IMAGES.cricket },
  { id: 'football', name: 'Football', tagline: '5-a-side to 11-a-side', icon: Goal, image: IMAGES.football },
  { id: 'volleyball', name: 'Volleyball', tagline: 'Indoor & sand courts', icon: Volleyball, image: IMAGES.volleyball },
  { id: 'badminton', name: 'Badminton', tagline: 'Wooden indoor courts', icon: Feather, image: IMAGES.badminton },
  { id: 'pickleball', name: 'Pickleball', tagline: 'The fastest-growing game', icon: CircleDot, image: IMAGES.pickleball },
  { id: 'swimming', name: 'Swimming', tagline: 'Lap lanes & pools', icon: Waves, image: IMAGES.swimming },
];

export const TIME_SLOTS = [
  '06:00 AM', '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
  '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM',
];
