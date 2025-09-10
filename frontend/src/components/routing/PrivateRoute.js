import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../../context/auth/authContext';

const PrivateRoute = ({ component: Component }) => {
  const authContext = useContext(AuthContext);
  const { isAuthenticated, loading } = authContext;

  if (loading) {
    return <div>Loading...</div>; // Show a loading indicator while checking auth status
  }

  // If the user is authenticated, render the component they were trying to access
  if (isAuthenticated) {
    return <Component />;
  }

  // If the user is not authenticated, redirect them to the login page
  return <Navigate to='/login' />;
};

export default PrivateRoute;