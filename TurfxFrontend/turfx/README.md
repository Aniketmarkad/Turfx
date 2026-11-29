# Turfx — Frontend

React + Vite + JavaScript frontend for Turfx, a multi-sport venue discovery and booking platform: homepage plus Registration → Email OTP → Login, wired to the Spring Boot backend.

## Run locally

Requires Node.js 18+.

```bash
cd turfx
npm install
npm run dev        # http://localhost:5173
```

Production build: `npm run build` then `npm run preview`.

## Backend connection

Copy `.env.example` to `.env` and set the Spring Boot URL (restart `npm run dev` after changing it):

```env
VITE_API_BASE_URL=http://localhost:8080
```

Leave it empty to call the same origin (e.g. behind a reverse proxy). The URL is read in one place only: `src/services/api.js`.

The backend must allow CORS from the frontend origin (`http://localhost:5173` in dev) for `POST` with `Content-Type: application/json`.

| Page | Route | API |
|---|---|---|
| Register ("Verify Email" button) | `/register` | `POST /api/users/register` |
| Verify Your Email (Resend OTP / Register) | `/verify-email` | `POST /api/users/resend-otp`, `POST /api/users/verify-email` |
| Login | `/login` | `POST /api/users/login` |
| Customer / Owner dashboard (placeholders) | `/customer/dashboard`, `/owner/dashboard` | none yet |

Production hosting must rewrite unknown paths to `index.html` (SPA fallback) so `/login` etc. work on refresh.

## Structure

```
src/
  App.jsx                 route table (+ per-route document title)
  router.jsx              tiny History-API router: <Link>, <Redirect>, useNavigate, useLocation
  config/                 routes + roles, OTP countdown length
  pages/HomePage.jsx      the homepage (search/filter state), unchanged from the old App.jsx
  pages/auth/             Register, VerifyEmail, Login
  pages/dashboard/        placeholder Customer / Owner dashboards
  services/api.js         single fetch client: base URL, JSON + plain-text bodies, safe error messages
  services/authService.js the four auth API calls
  context/AuthContext.jsx logged-in profile { userId, fullName, role } (no password, no token yet)
  utils/                  validation rules, backend-error classification
  components/auth/        AuthLayout, FormField, OtpInput, Alert, RequireRole
  styles/auth.css         auth page styles (builds on index.css tokens)
  data/sports.js          sports list, image URLs, time slots
  data/venues.js          SAMPLE venue data (replace with API later)
  components/             Header, Hero, SearchPanel, SportCard(s), VenueCard(s), WhyChoose, Footer, Toast, SafeImage, Logo
  styles/index.css        design tokens + all styles
```

## Notes

- Venues are clearly labelled sample data. Book Now and View Details still show a "not available yet" message.
- Login/Register are real. The backend returns no JWT yet, so the logged-in profile is only a UI convenience kept in `sessionStorage`; add the token handling in `services/api.js` when JWT arrives.
- Images load from Unsplash; if one fails, a green placeholder with the sport icon is shown instead.
- When the Spring Boot API is ready, replace `data/venues.js` with a fetch in `App.jsx`.
