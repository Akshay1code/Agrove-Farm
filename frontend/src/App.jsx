import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

import Layout from './pages/layout';
import Dashboard from './pages/dashboard';
import MyFields from './pages/myfields';
import Records from './pages/records';
import Advisory from './pages/advisory';
import Auth from './pages/auth';
import Profile from './pages/profile';
import ForgotUsername from './pages/forgot-username';
import AdminAdvisory from './pages/admin-advisory';
import ErrorPages from './components/ErrorPages';
import AuthGuard from './components/AuthGuard';
import LandingGate from './components/LandingGate';
import { errorPageForStatus } from './services/apiClient';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles/toast.css';

function ApiErrorRedirector() {
  const navigate = useNavigate();
  useEffect(() => {
    const handleError = (event) => {
      navigate(`/${errorPageForStatus(event.detail?.status)}`, { replace: true });
    };
    window.addEventListener('agrove:api-error', handleError);
    return () => window.removeEventListener('agrove:api-error', handleError);
  }, [navigate]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ApiErrorRedirector />
      <ToastContainer
        position="top-right"
        autoClose={3500}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<LandingGate />} />

        {/* Authentication */}
        <Route path="/auth" element={<Auth />} />
        <Route path="/forgot-username" element={<ForgotUsername />} />

        {/* Dashboard and related pages */}
        <Route
          element={<AuthGuard />}
        >
          <Route element={<Layout><Outlet /></Layout>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/fields" element={<MyFields />} />
            <Route path="/activities" element={<Records />} />
            <Route path="/advisory" element={<Advisory />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>
        <Route element={<AuthGuard roles={['admin']} />}><Route path="/admin/advisory" element={<AdminAdvisory />} /></Route>

        {/* Error pages */}
        <Route path="/401" element={<ErrorPages code={401} />} />
        <Route path="/404" element={<ErrorPages code={404} />} />
        <Route path="/500" element={<ErrorPages code={500} />} />

        {/* Any unknown URL → 404 */}
        <Route path="*" element={<ErrorPages code={404} />} />
      </Routes>
    </BrowserRouter>
  );
}
