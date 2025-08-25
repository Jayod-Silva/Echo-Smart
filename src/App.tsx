// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import WasteReport from './pages/WasteReport';
import { Marketplace } from './pages/Marketplace';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import AdminDashboard from './pages/Dashboards/AdminDashboard';
import BranchManagerDashboard from './pages/Dashboards/BranchManagerDashboard';
import WorkerDashboard from './pages/Dashboards/WorkerDashboard';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* ✅ Public pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ✅ User routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/wastereport"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <WasteReport />
              </ProtectedRoute>
            }
          />

          <Route
            path="/marketplace"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <Marketplace />
              </ProtectedRoute>
            }
          />

          <Route
            path="/contact"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <Contact />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* ✅ Admin & staff dashboards */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/branch-manager"
            element={
              <ProtectedRoute allowedRoles={['branch_manager']}>
                <BranchManagerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/worker"
            element={
              <ProtectedRoute allowedRoles={['worker']}>
                <WorkerDashboard />
              </ProtectedRoute>
            }
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
