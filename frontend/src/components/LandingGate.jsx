import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Landing from '../pages/landing';
import { authService } from '../services/authService';

export default function LandingGate() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    authService.refresh()
      .then(() => {
        if (active) navigate('/dashboard', { replace: true });
      })
      .catch(() => {
        if (active) setChecking(false);
      });

    return () => { active = false; };
  }, [navigate]);

  if (checking) return <div aria-live="polite">Checking your session...</div>;
  return <Landing />;
}
