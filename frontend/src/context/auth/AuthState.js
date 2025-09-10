import React, { useReducer, useEffect, useCallback } from 'react';
import axios from 'axios';
import AuthContext from './authContext';
import authReducer from './authReducer';
import setAuthToken from '../../utils/setAuthToken';
import {
  SIGNUP_SUCCESS,
  SIGNUP_FAIL,
  USER_LOADED,
  AUTH_ERROR,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
  LOGOUT,
  CLEAR_ERRORS,
} from '../types';

const AuthState = props => {
  const initialState = {
    token: localStorage.getItem('token'),
    isAuthenticated: null,
    loading: true,
    user: null,
    error: null,
  };

  const [state, dispatch] = useReducer(authReducer, initialState);

  const loadUser = useCallback(async () => {
    if (localStorage.token) {
      setAuthToken(localStorage.token);
    }
    try {
      const res = await axios.get('/api/auth');
      dispatch({ type: USER_LOADED, payload: res.data });
    } catch (err) {
      dispatch({ type: AUTH_ERROR });
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const signup = useCallback(async formData => {
    try {
      const res = await axios.post('/api/auth/signup', formData, {
        headers: { 'Content-Type': 'application/json' },
      });
      dispatch({ type: SIGNUP_SUCCESS, payload: res.data });
      loadUser();
    } catch (err) {
      dispatch({ type: SIGNUP_FAIL, payload: err.response.data.msg });
    }
  }, [loadUser]);

  const login = useCallback(async formData => {
    try {
      const res = await axios.post('/api/auth/login', formData, {
        headers: { 'Content-Type': 'application/json' },
      });
      dispatch({ type: LOGIN_SUCCESS, payload: res.data });
      loadUser();
    } catch (err) {
      dispatch({ type: LOGIN_FAIL, payload: err.response.data.msg });
    }
  }, [loadUser]);

  const logout = useCallback(() => dispatch({ type: LOGOUT }), []);
  
  const clearErrors = useCallback(() => dispatch({ type: CLEAR_ERRORS }), []);

  return (
    <AuthContext.Provider
      value={{
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        loading: state.loading,
        user: state.user,
        error: state.error,
        signup,
        loadUser,
        login,
        logout,
        clearErrors,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthState;

