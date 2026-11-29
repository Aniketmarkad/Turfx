import { IMAGES } from './sports';

// SAMPLE DATA ONLY — these venues, prices and ratings are fictional placeholders.
// Replace this file with an API call when the Spring Boot backend is ready.
export const VENUES = [
  { id: 1, name: 'Greenfield Turf Arena', location: 'Greenfield Park, Sector 4', sport: 'football', sportLabel: 'Football', price: 1200, rating: 4.8, reviews: 212, image: IMAGES.football },
  { id: 2, name: 'Pavilion Cricket Ground', location: 'Stadium Road, North Block', sport: 'cricket', sportLabel: 'Cricket', price: 1800, rating: 4.7, reviews: 164, image: IMAGES.cricket },
  { id: 3, name: 'Smash Indoor Courts', location: 'Lakeview Complex, Level 2', sport: 'badminton', sportLabel: 'Badminton', price: 450, rating: 4.9, reviews: 318, image: IMAGES.badminton },
  { id: 4, name: 'Sandline Volleyball Club', location: 'Riverside Avenue', sport: 'volleyball', sportLabel: 'Volleyball', price: 700, rating: 4.6, reviews: 97, image: IMAGES.volleyball },
  { id: 5, name: 'Dink Club Pickleball', location: 'Orchard Lane, East Side', sport: 'pickleball', sportLabel: 'Pickleball', price: 600, rating: 4.8, reviews: 143, image: IMAGES.pickleball },
  { id: 6, name: 'BlueLane Aquatic Centre', location: 'Hillcrest Sports Village', sport: 'swimming', sportLabel: 'Swimming', price: 350, rating: 4.5, reviews: 76, image: IMAGES.swimming },
];
