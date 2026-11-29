import { LogOut } from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import { Link, useNavigate } from '../../router';
import { ROUTES } from '../../config/routes';
import { useAuth } from '../../context/AuthContext';

/** Placeholder landing screen shared by both roles until real dashboards are built. */
export default function DashboardShell({ title, blurb }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <AuthLayout labelledBy="dash-title">
      <header className="auth-head">
        <h1 id="dash-title">{title}</h1>
        <p>Welcome, {user?.fullName}!</p>
      </header>
      <p className="auth-muted auth-center">{blurb}</p>
      <div className="otp-actions">
        <Link to={ROUTES.HOME} className="btn btn--outline btn--lg">Go to Home</Link>
        <button type="button" className="btn btn--primary btn--lg" onClick={handleLogout}>
          <LogOut size={17} aria-hidden="true" /> Logout
        </button>
      </div>
    </AuthLayout>
  );
}
