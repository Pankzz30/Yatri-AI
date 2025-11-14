import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, Button, Typography, Divider, CircularProgress } from '@mui/material';
import { Email, Lock, Person } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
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
    const { theme } = useTheme();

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
            p: { xs: 2, md: 4 },
            background: theme === 'dark'
                ? 'linear-gradient(135deg, #0F1115 0%, #1a1a1a 50%, #0F1115 100%)'
                : 'linear-gradient(135deg, #fef2f2 0%, #ffffff 50%, #fff7ed 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Floating Background Icons */}
            <Box sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0.1,
                pointerEvents: 'none'
            }}>
                {['✈️', '🌍', '🏖️', '🏔️', '🗺️'].map((icon, index) => (
                    <motion.div
                        key={index}
                        animate={{
                            y: [0, -20, 0],
                            x: [0, 10, -10, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 8 + index * 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{
                            position: 'absolute',
                            fontSize: '2rem',
                            left: `${20 + index * 15}%`,
                            top: `${10 + index * 20}%`
                        }}
                    >
                        {icon}
                    </motion.div>
                ))}
            </Box>
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <Card sx={{ 
                    maxWidth: 450, 
                    width: '100%', 
                    background: theme === 'dark'
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRadius: '24px',
                    border: theme === 'dark'
                        ? '1px solid rgba(255, 255, 255, 0.2)'
                        : '1px solid rgba(230, 57, 70, 0.2)',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        transform: 'scale(1.02)',
                        boxShadow: '0 25px 80px rgba(230, 57, 70, 0.15)'
                    }
                }}>
                    <CardContent sx={{ p: { xs: 4, md: 6 } }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                                <Logo size="large" />
                            </Box>
                            <Typography 
                                variant="body1" 
                                textAlign="center" 
                                sx={{ 
                                    color: theme === 'dark' ? '#f87171' : '#dc2626',
                                    mb: 4,
                                    fontWeight: 500
                                }}
                            >
                                Your Intelligent Travel Companion ✈️
                            </Typography>
                            <Typography 
                                variant="h4" 
                                component="h1" 
                                gutterBottom 
                                textAlign="center" 
                                sx={{ 
                                    color: theme === 'dark' ? '#ffffff' : '#1f2937',
                                    fontWeight: 700,
                                    mb: 4
                                }}
                            >
                                {isLogin ? 'Welcome Back' : 'Create Account'}
                            </Typography>
                        </motion.div>
                    
                        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                            {!isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                                    style={{ marginBottom: '24px' }}
                                >
                                    <Box sx={{ position: 'relative' }}>
                                        <Person 
                                            sx={{
                                                position: 'absolute',
                                                left: '12px',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                fontSize: '20px',
                                                color: formData.name ? '#f87171' : '#9ca3af',
                                                transition: 'color 0.2s ease',
                                                zIndex: 1
                                            }}
                                        />
                                        <Box
                                            component="input"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Full Name"
                                            required
                                            sx={{
                                                width: '100%',
                                                padding: '12px 16px 12px 40px',
                                                borderRadius: '12px',
                                                border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.1)',
                                                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.8)',
                                                backdropFilter: 'blur(12px)',
                                                WebkitBackdropFilter: 'blur(12px)',
                                                color: theme === 'dark' ? '#f3f4f6' : '#1f2937',
                                                fontSize: '16px',
                                                fontWeight: 500,
                                                letterSpacing: '0.025em',
                                                outline: 'none',
                                                transition: 'all 0.2s ease',
                                                '&::placeholder': {
                                                    color: theme === 'dark' ? 'rgba(156,163,175,0.6)' : 'rgba(107,114,128,0.6)'
                                                },
                                                '&:focus': {
                                                    border: 'none',
                                                    boxShadow: '0 0 0 2px rgba(230,57,70,0.7), 0 0 12px rgba(230,57,70,0.4)',
                                                    backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.9)'
                                                },
                                                '&:hover': {
                                                    backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.85)'
                                                }
                                            }}
                                        />
                                    </Box>
                                </motion.div>
                            )}
                        
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                                style={{ marginBottom: '24px' }}
                            >
                                <Box sx={{ position: 'relative' }}>
                                    <Email 
                                        sx={{
                                            position: 'absolute',
                                            left: '12px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            fontSize: '20px',
                                            color: formData.email ? '#f87171' : '#9ca3af',
                                            transition: 'color 0.2s ease',
                                            zIndex: 1
                                        }}
                                    />
                                    <Box
                                        component="input"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Email Address"
                                        required
                                        sx={{
                                            width: '100%',
                                            padding: '12px 16px 12px 40px',
                                            borderRadius: '12px',
                                            border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.1)',
                                            backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.8)',
                                            backdropFilter: 'blur(12px)',
                                            WebkitBackdropFilter: 'blur(12px)',
                                            color: theme === 'dark' ? '#f3f4f6' : '#1f2937',
                                            fontSize: '16px',
                                            fontWeight: 500,
                                            letterSpacing: '0.025em',
                                            outline: 'none',
                                            transition: 'all 0.2s ease',
                                            '&::placeholder': {
                                                color: theme === 'dark' ? 'rgba(156,163,175,0.6)' : 'rgba(107,114,128,0.6)'
                                            },
                                            '&:focus': {
                                                border: 'none',
                                                boxShadow: '0 0 0 2px rgba(230,57,70,0.7), 0 0 12px rgba(230,57,70,0.4)',
                                                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.9)'
                                            },
                                            '&:hover': {
                                                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.85)'
                                            }
                                        }}
                                    />
                                </Box>
                            </motion.div>
                        
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                                style={{ marginBottom: '24px' }}
                            >
                                <Box sx={{ position: 'relative' }}>
                                    <Lock 
                                        sx={{
                                            position: 'absolute',
                                            left: '12px',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            fontSize: '20px',
                                            color: formData.password ? '#f87171' : '#9ca3af',
                                            transition: 'color 0.2s ease',
                                            zIndex: 1
                                        }}
                                    />
                                    <Box
                                        component="input"
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Password"
                                        required
                                        sx={{
                                            width: '100%',
                                            padding: '12px 16px 12px 40px',
                                            borderRadius: '12px',
                                            border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.1)',
                                            backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.8)',
                                            backdropFilter: 'blur(12px)',
                                            WebkitBackdropFilter: 'blur(12px)',
                                            color: theme === 'dark' ? '#f3f4f6' : '#1f2937',
                                            fontSize: '16px',
                                            fontWeight: 500,
                                            letterSpacing: '0.025em',
                                            outline: 'none',
                                            transition: 'all 0.2s ease',
                                            '&::placeholder': {
                                                color: theme === 'dark' ? 'rgba(156,163,175,0.6)' : 'rgba(107,114,128,0.6)'
                                            },
                                            '&:focus': {
                                                border: 'none',
                                                boxShadow: '0 0 0 2px rgba(230,57,70,0.7), 0 0 12px rgba(230,57,70,0.4)',
                                                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.9)'
                                            },
                                            '&:hover': {
                                                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.85)'
                                            }
                                        }}
                                    />
                                </Box>
                            </motion.div>
                        
                            {!isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
                                    style={{ marginBottom: '24px' }}
                                >
                                    <Box sx={{ position: 'relative' }}>
                                        <Lock 
                                            sx={{
                                                position: 'absolute',
                                                left: '12px',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                fontSize: '20px',
                                                color: formData.confirmPassword ? '#f87171' : '#9ca3af',
                                                transition: 'color 0.2s ease',
                                                zIndex: 1
                                            }}
                                        />
                                        <Box
                                            component="input"
                                            type="password"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Confirm Password"
                                            required
                                            sx={{
                                                width: '100%',
                                                padding: '12px 16px 12px 40px',
                                                borderRadius: '12px',
                                                border: theme === 'dark' ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.1)',
                                                backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.8)',
                                                backdropFilter: 'blur(12px)',
                                                WebkitBackdropFilter: 'blur(12px)',
                                                color: theme === 'dark' ? '#f3f4f6' : '#1f2937',
                                                fontSize: '16px',
                                                fontWeight: 500,
                                                letterSpacing: '0.025em',
                                                outline: 'none',
                                                transition: 'all 0.2s ease',
                                                '&::placeholder': {
                                                    color: theme === 'dark' ? 'rgba(156,163,175,0.6)' : 'rgba(107,114,128,0.6)'
                                                },
                                                '&:focus': {
                                                    border: 'none',
                                                    boxShadow: '0 0 0 2px rgba(230,57,70,0.7), 0 0 12px rgba(230,57,70,0.4)',
                                                    backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.9)'
                                                },
                                                '&:hover': {
                                                    backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.85)'
                                                }
                                            }}
                                        />
                                    </Box>
                                </motion.div>
                            )}
                        
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Typography 
                                        color="error" 
                                        sx={{ 
                                            mb: 3,
                                            p: 2,
                                            borderRadius: '8px',
                                            backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                            border: '1px solid rgba(239, 68, 68, 0.3)'
                                        }}
                                    >
                                        {error}
                                    </Typography>
                                </motion.div>
                            )}
                        
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    size="large"
                                    disabled={loading}
                                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
                                    sx={{ 
                                        mb: 3,
                                        height: '56px',
                                        borderRadius: '16px',
                                        background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                        fontWeight: 600,
                                        fontSize: '1.1rem',
                                        textTransform: 'none',
                                        boxShadow: '0 8px 32px rgba(230, 57, 70, 0.3)',
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, #D32F2F 0%, #E63946 100%)',
                                            boxShadow: '0 12px 40px rgba(230, 57, 70, 0.4)'
                                        },
                                        '&:disabled': {
                                            background: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)'
                                        }
                                    }}
                                >
                                    {loading ? (isLogin ? 'Logging in...' : 'Creating Account...') : (isLogin ? 'Login' : 'Sign Up')}
                                </Button>
                            </motion.div>
                        </Box>
                    
                        <Divider sx={{ 
                            my: 3,
                            '&::before, &::after': {
                                borderColor: theme === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'
                            },
                            '& .MuiDivider-wrapper': {
                                color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                                fontWeight: 500
                            }
                        }}>OR</Divider>
                    
                        <Box sx={{ textAlign: 'center', mb: 3 }}>
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div 
                                    id="google-signin-button" 
                                    style={{
                                        borderRadius: '12px',
                                        overflow: 'hidden',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}
                                ></div>
                            </motion.div>
                        </Box>
                    
                        <Typography 
                            textAlign="center"
                            sx={{ color: theme === 'dark' ? '#d1d5db' : '#4b5563' }}
                        >
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <Button 
                                variant="text" 
                                onClick={switchMode}
                                sx={{
                                    color: '#E63946',
                                    fontWeight: 600,
                                    textTransform: 'none',
                                    '&:hover': {
                                        color: '#D32F2F',
                                        backgroundColor: 'rgba(230, 57, 70, 0.1)'
                                    }
                                }}
                            >
                                {isLogin ? 'Sign up' : 'Login'}
                            </Button>
                        </Typography>
                    </CardContent>
                </Card>
            </motion.div>
        </Box>
    );
};

export default Auth;