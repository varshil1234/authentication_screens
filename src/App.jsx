import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import VerifyIdentityPage from './pages/VerifyIdentityPage';
import CreatePasswordPage from './pages/CreatePasswordPage';
import SuccessPage from './pages/SuccessPage';
import AdminDashboard from './pages/AdminDashboard'; // Imported the new dashboard

function App() {
  return (
    <Router>
      <div className="min-h-screen w-full font-sans bg-white">
        <Routes>
          {/* Default route loads the Login page */}
          <Route path="/" element={<LoginPage />} />
          
          {/* Authentication flow routes */}
          <Route path="/verify-otp" element={<VerifyIdentityPage />} />
          <Route path="/create-password" element={<CreatePasswordPage />} />
          <Route path="/success" element={<SuccessPage />} />
          
          {/* Main application routes */}
          <Route path="/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;