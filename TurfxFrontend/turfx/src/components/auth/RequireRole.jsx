import { Redirect } from '../../router';
import { ROUTES, dashboardPathForRole } from '../../config/routes';
import { useAuth } from '../../context/AuthContext';

/**
 * Client-side route guard (UX only; the backend must still authorise every API call).
 * Not logged in -> Login. Logged in with a different role -> that role's own dashboard.
 */
export default function RequireRole({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Redirect to={ROUTES.LOGIN} />;
  if (user.role !== role) return <Redirect to={dashboardPathForRole(user.role)} />;
  return children;
}
