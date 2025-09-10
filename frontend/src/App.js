import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; // Import Routes instead of Switch
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Signup from './components/auth/Signup';
import Login from './components/auth/Login';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import StoreOwnerDashboard from './pages/StoreOwnerDashboard';
import PrivateRoute from './components/routing/PrivateRoute';

import AuthState from './context/auth/AuthState';
import setAuthToken from './utils/setAuthToken';
import './App.css';

if (localStorage.token) {
  setAuthToken(localStorage.token);
}

const App = () => {
  return (
    <AuthState>
      <Router>
        <>
          <Navbar />
          <div className="container">
            {/* Use Routes instead of Switch */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              
              {/* Private Routes need to be wrapped differently in v6 */}
              <Route path="/admin" element={<PrivateRoute component={AdminDashboard} />} />
              <Route path="/dashboard" element={<PrivateRoute component={UserDashboard} />} />
              <Route path="/store" element={<PrivateRoute component={StoreOwnerDashboard} />} />
            </Routes>
          </div>
        </>
      </Router>
    </AuthState>
  );
};

export default App;
