import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles/toast.css';

import ErrorPages from './components/ErrorPages';
import Landing from './pages/landing';
import Layout from './pages/layout';
import Dashboard from './pages/dashboard';
import MyFields from './pages/myfields';
import Records from './pages/records';
import Advisory from './pages/advisory';
import Auth from './pages/auth';
import ForgotUsername from './pages/forgot-username';

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Landing />} />

        {/* Authentication */}
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/forgot-username"
          element={<ForgotUsername />}
        />

        {/* Dashboard and related pages */}
        <Route
          element={
            <Layout>
              <Outlet />
            </Layout>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/fields" element={<MyFields />} />
          <Route path="/activities" element={<Records />} />
          <Route path="/advisory" element={<Advisory />} />
        </Route>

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