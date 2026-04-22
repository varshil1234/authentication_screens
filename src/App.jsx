import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import VerifyIdentityPage from './pages/VerifyIdentityPage';
import CreatePasswordPage from './pages/CreatePasswordPage';
import SuccessPage from './pages/SuccessPage';
import AdminDashboard from './pages/AdminDashboard';
import UserDetails from './pages/UserDetails';
import AddUser from './pages/AddUser'; 
import EditUser from './pages/EditUser'; 
// Import the new Document Management page
import DocumentManagement from './pages/DocumentManagement'; 

function App() {
  return (
    <Router>
      <div className="min-h-screen w-full font-sans bg-white">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/verify-otp" element={<VerifyIdentityPage />} />
          <Route path="/create-password" element={<CreatePasswordPage />} />
          <Route path="/success" element={<SuccessPage />} />
          
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/user-details" element={<UserDetails />} />
          <Route path="/add-user" element={<AddUser />} />
          <Route path="/edit-user" element={<EditUser />} />
          
          {/* Add the new Documents route here */}
          <Route path="/documents" element={<DocumentManagement />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;