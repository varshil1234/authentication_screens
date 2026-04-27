import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';

// Lazy loading pages for better performance
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const VerifyIdentityPage = lazy(() => import('./pages/auth/VerifyIdentityPage'));
const CreatePasswordPage = lazy(() => import('./pages/auth/CreatePasswordPage'));
const SuccessPage = lazy(() => import('./pages/auth/SuccessPage'));

const UsersListPage = lazy(() => import('./pages/users/UsersListPage'));
const AddUserPage = lazy(() => import('./pages/users/AddUserPage'));
const EditUserPage = lazy(() => import('./pages/users/EditUserPage'));
const UserDetailsPage = lazy(() => import('./pages/users/UserDetailsPage'));
const DocumentManagement = lazy(() => import('./pages/documents/DocumentManagement'));

// Mock Auth Hook
const useAuth = () => ({ user: { role: 'admin' }, isLoading: false });

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="flex h-dvh items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
};

export default function App() {
  return (
    <Router>
      <Suspense fallback={<div className="flex h-dvh items-center justify-center text-[#21408E] font-medium">Loading OHC Platform...</div>}>
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/verify-otp" element={<VerifyIdentityPage />} />
          <Route path="/create-password" element={<CreatePasswordPage />} />
          <Route path="/success" element={<SuccessPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin', 'management', 'hr']} />}>
            <Route path="/dashboard" element={<UsersListPage />} />
            <Route path="/add-user" element={<AddUserPage />} />
            <Route path="/edit-user" element={<EditUserPage />} />
            <Route path="/user-details" element={<UserDetailsPage />} />
            <Route path="/documents" element={<DocumentManagement />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}