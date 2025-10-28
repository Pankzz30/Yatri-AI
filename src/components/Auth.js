import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, TextField, Button, Typography, Divider } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import Logo from './Logo';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login, signup, googleSignIn } = useAuth();

    useEffect(() => {
        const initializeGoogleSignIn = () => {
            if (window.google && window.google.accounts) {
                window.google.accounts.id.initialize({
                    client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
                    callback: (response) => googleSignIn(response.credential)
                });
                
                const buttonElement = document.getElementById('google-signin-button');
                if (buttonElement) {
                    window.google.accounts.id.renderButton(buttonElement, {
                        theme: 'outline',
                        size: 'large',
                        width: '100%',
                        text: 'signin_with',
                        shape: 'rectangular'
                    });
                }
            } else {
                // Retry after a short delay if Google script isn't loaded yet
                setTimeout(initializeGoogleSignIn, 100);
            }
        };

        initializeGoogleSignIn();
    }, [googleSignIn]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            let result;
            if (isLogin) {
                result = login(formData.email, formData.password);
            } else {
                result = signup(formData.name, formData.email, formData.password, formData.confirmPassword);
            }

            if (!result.success) {
                setError(result.error);
            }
        } catch (err) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const switchMode = () => {
        setIsLogin(!isLogin);
        setError('');
        setFormData({
            name: '',
            email: '',
            password: '',
            confirmPassword: ''
        });
    };

    return (
        <Box sx={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            p: 2,
            background: 'linear-gradient(135deg, #fff 0%, #ffebee 100%)'
        }}>
            <Card sx={{ maxWidth: 400, width: '100%', borderRadius: 3, boxShadow: '0 8px 32px rgba(211, 47, 47, 0.1)' }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                        <Logo size="large" />
                    </Box>
                    <Typography variant="h4" component="h1" gutterBottom textAlign="center" sx={{ color: '#d32f2f' }}>
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </Typography>
                    
                    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                        {!isLogin && (
                            <TextField
                                fullWidth
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                sx={{ mb: 2 }}
                            />
                        )}
                        
                        <TextField
                            fullWidth
                            label="Email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            sx={{ mb: 2 }}
                        />
                        
                        <TextField
                            fullWidth
                            label="Password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            sx={{ mb: 2 }}
                        />
                        
                        {!isLogin && (
                            <TextField
                                fullWidth
                                label="Confirm Password"
                                name="confirmPassword"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                sx={{ mb: 2 }}
                            />
                        )}
                        
                        {error && (
                            <Typography color="error" sx={{ mb: 2 }}>
                                {error}
                            </Typography>
                        )}
                        
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={loading}
                            sx={{ mb: 2 }}
                        >
                            {loading ? (isLogin ? 'Logging in...' : 'Creating Account...') : (isLogin ? 'Login' : 'Sign Up')}
                        </Button>
                    </Box>
                    
                    <Divider sx={{ my: 2 }}>OR</Divider>
                    
                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                        <div id="google-signin-button"></div>
                    </Box>
                    
                    <Typography textAlign="center">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <Button variant="text" onClick={switchMode}>
                            {isLogin ? 'Sign up' : 'Login'}
                        </Button>
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
};

export default Auth;