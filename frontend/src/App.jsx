import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Landing from './pages/landing';
import Layout from './pages/layout';
import Dashboard from './pages/dashboard';
import MyFields from './pages/myfields';
import Records from './pages/records';
import Advisory from './pages/advisory';
import Auth from './pages/auth';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page has its own top navigation */}
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />

        {/* Dashboard and related pages are wrapped in the Layout shell */}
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
      </Routes>
    </BrowserRouter>
  );
}
