import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../context/auth/authContext';

const Login = () => {
    const authContext = useContext(AuthContext);
    const { login, isAuthenticated, error, clearErrors, user, loading } = authContext;
    const navigate = useNavigate();

    useEffect(() => {
        // Wait for loading to be false and user to be loaded before redirecting
        if (isAuthenticated && !loading && user) {
            if (user.role === 'System Administrator') {
                navigate('/admin');
            } else if (user.role === 'Store Owner') {
                navigate('/store');
            } else {
                navigate('/dashboard');
            }
        }
        if (error) {
            alert(error); // Using alert for simplicity, a toast notification is better UX
            clearErrors();
        }
    }, [isAuthenticated, error, user, loading, navigate, clearErrors]);

    const [userLogin, setUserLogin] = useState({
        email: '',
        password: ''
    });

    const { email, password } = userLogin;

    const onChange = e => setUserLogin({ ...userLogin, [e.target.name]: e.target.value });

    const onSubmit = e => {
        e.preventDefault();
        if (email === '' || password === '') {
            alert('Please fill in all fields');
        } else {
            login({ email, password });
        }
    };

    return (
        <div className='form-container'>
            <h1>
                Account <span className='text-primary'>Login</span>
            </h1>
            <form onSubmit={onSubmit}>
                <div className='form-group'>
                    <label htmlFor='email'>Email Address</label>
                    <input type='email' name='email' value={email} onChange={onChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor='password'>Password</label>
                    <input type='password' name='password' value={password} onChange={onChange} required />
                </div>
                <input type='submit' value='Login' className='btn btn-primary btn-block' />
            </form>
        </div>
    );
};

export default Login;