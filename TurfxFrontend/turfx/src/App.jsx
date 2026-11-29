import { useEffect } from 'react';
import { Redirect, useLocation } from './router';
import { ROLES, ROUTES } from './config/routes';
import HomePage from './pages/HomePage';
import Register from './pages/auth/Register';
import VerifyEmail from './pages/auth/VerifyEmail';
import Login from './pages/auth/Login';
import CustomerDashboard from './pages/dashboard/CustomerDashboard';
import OwnerDashboard from './pages/dashboard/OwnerDashboard';
import RequireRole from './components/auth/RequireRole';

const HOME_TITLE = 'Turfx — Your Game. Your Ground.';
const TITLES = {
  [ROUTES.LOGIN]: 'Login — Turfx',
  [ROUTES.REGISTER]: 'Create Your Account — Turfx',
  [ROUTES.VERIFY_EMAIL]: 'Verify Your Email — Turfx',
  [ROUTES.CUSTOMER_DASHBOARD]: 'Customer Dashboard — Turfx',
  [ROUTES.OWNER_DASHBOARD]: 'Owner Dashboard — Turfx',
};

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] ?? HOME_TITLE;
  }, [pathname]);

  switch (pathname) {
    case ROUTES.HOME:
      return <HomePage />;
    case ROUTES.LOGIN:
      return <Login />;
    case ROUTES.REGISTER:
      return <Register />;
    case ROUTES.VERIFY_EMAIL:
      return <VerifyEmail />;
    case ROUTES.CUSTOMER_DASHBOARD:
      return <RequireRole role={ROLES.CUSTOMER}><CustomerDashboard /></RequireRole>;
    case ROUTES.OWNER_DASHBOARD:
      return <RequireRole role={ROLES.OWNER}><OwnerDashboard /></RequireRole>;
    default:
      return <Redirect to={ROUTES.HOME} />;
  }
}
