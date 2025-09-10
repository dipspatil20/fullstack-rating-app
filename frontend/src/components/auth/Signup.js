import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../context/auth/authContext';

const Signup = () => {
    const authContext = useContext(AuthContext);
    const { signup, isAuthenticated, error, clearErrors, loading } = authContext;
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated && !loading) {
            navigate('/dashboard');
        }
        if (error) {
            alert(error);
            clearErrors();
        }
    }, [isAuthenticated, error, loading, navigate, clearErrors]);

    const [user, setUser] = useState({
        name: '',
        email: '',
        address: '',
        password: '',
        password2: ''
    });

    const { name, email, address, password, password2 } = user;

    const onChange = e => setUser({ ...user, [e.target.name]: e.target.value });

    const onSubmit = e => {
        e.preventDefault();
        if (name === '' || email === '' || password === '') {
            alert('Please enter all required fields');
            return;
        }
        if (password.length < 8) {
            alert('Password must be at least 8 characters');
            return;
        }
        if (password !== password2) {
            alert('Passwords do not match');
        } else {
            signup({ name, email, address, password });
        }
    };

    return (
        <div className='form-container'>
            <h1>
                Account <span className='text-primary'>Signup</span>
            </h1>
            <form onSubmit={onSubmit}>
                <div className='form-group'>
                    <label htmlFor='name'>Name</label>
                    <input type='text' name='name' value={name} onChange={onChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor='email'>Email Address</label>
                    <input type='email' name='email' value={email} onChange={onChange} required />
                </div>
                <div className='form-group'>
                    <label htmlFor='address'>Address</label>
                    <input type='text' name='address' value={address} onChange={onChange} />
                </div>
                <div className='form-group'>
                    <label htmlFor='password'>Password</label>
                    <input type='password' name='password' value={password} onChange={onChange} required minLength='8' />
                </div>
                <div className='form-group'>
                    <label htmlFor='password2'>Confirm Password</label>
                    <input type='password' name='password2' value={password2} onChange={onChange} required minLength='8' />
                </div>
                <input type='submit' value='Signup' className='btn btn-primary btn-block' />
            </form>
        </div>
    );
};

export default Signup;