import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import WorkspaceSkeleton from './WorkspaceSkeleton.jsx';

export function homeForRole(role) {
  return role === 'passenger' ? '/passenger/dashboard' : '/dashboard';
}

export default function ProtectedRoute({ roles }) {
  const { user, token, loading } = useAuth();
  const location = useLocation();

  // The layout shell already renders around this guard. While a stored token
  // is being exchanged for a profile, reserve only the content area instead of
  // taking over the whole viewport.
  if (loading) {
    return <WorkspaceSkeleton />;
  }

  // No token, or a token that failed hydration, is unauthenticated. Redirect
  // as soon as hydration settles instead of leaving a loader on screen.
  if (!token || !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (roles?.length && !roles.includes(user.role)) {
    return <Navigate to={homeForRole(user.role)} replace />;
  }

  return <Outlet />;
}
