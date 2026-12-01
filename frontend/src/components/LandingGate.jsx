import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Landing from '../pages/landing';
import { authService } from '../services/authService';

export default function LandingGate() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    // Landing owns the first refresh attempt. AuthGuard will use the token
    // produced here when it loads the dashboard profile.
    authService.refresh()
      .then(() => authService.profile())
      .then((profile) => {
        if (active) navigate(profile?.role === 'admin' ? '/admin/advisory' : '/dashboard', { replace: true });
      })
      .catch(() => {
        if (active) setChecking(false);
      });

    return () => { active = false; };
  }, [navigate]);

  if (checking) return <div aria-live="polite">Checking your session...</div>;
  return <Landing />;
}
