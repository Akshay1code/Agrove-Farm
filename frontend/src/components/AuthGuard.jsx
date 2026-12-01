import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { authService, tokenStore } from '../services/authService';
import { errorPageForStatus } from '../services/apiClient';

export default function AuthGuard({ roles = [] }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [state, setState] = useState({ loading: true, profile: null, error: null });
  useEffect(() => {
    let active = true;
    const restoreSession = tokenStore.get()
      ? Promise.resolve()
      : authService.refresh();

    restoreSession.then(() => authService.profile())
      .then((profile) => active && setState({ loading: false, profile, error: null }))
      .catch((error) => {
        if (!active) return;
        if (error.status === 401) navigate('/auth', { replace: true });
        else if (error.status) navigate(`/${errorPageForStatus(error.status)}`, { replace: true });
        setState({ loading: false, profile: null, error });
      });

    return () => { active = false; };
  }, [navigate]);

  if (state.loading) return <div aria-live="polite">Checking your session...</div>;
  if (!tokenStore.get()) return <Navigate to="/auth" replace state={{ from: location }} />;
  if (state.error) return null;

  // Keep administrators in the admin workspace even when they open the
  // farmer dashboard URL directly.
  if (state.profile?.role === 'admin' && roles.includes('farmer')) {
    return <Navigate to="/admin/advisory" replace />;
  }

  const userRoles = state.profile?.roles || state.profile?.role || [];
  const normalizedRoles = Array.isArray(userRoles) ? userRoles : [userRoles];
  if (roles.length && !roles.some((role) => normalizedRoles.includes(role))) {
    return <Navigate to="/401" replace />;
  }

  return <Outlet />;
}
