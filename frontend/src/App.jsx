import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Landing from './pages/landing';
import Layout from './pages/layout';
import Dashboard from './pages/dashboard';
import MyFields from './pages/myfields';
import Records from './pages/records';
import Advisory from './pages/advisory';
<<<<<<< HEAD
import Auth from './pages/auth';
=======
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page has its own top navigation */}
        <Route path="/" element={<Landing />} />
<<<<<<< HEAD
        <Route path="/auth" element={<Auth />} />
=======
>>>>>>> d9c7b1e51c795a08789266aeaa8994795ce50eea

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
