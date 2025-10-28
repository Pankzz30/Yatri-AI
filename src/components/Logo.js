import React from 'react';
import { Box, Typography } from '@mui/material';
import { TravelExplore } from '@mui/icons-material';

const Logo = ({ size = 'medium', showText = true, headerMode = false }) => {
    const sizes = {
        small: { icon: 24, text: '1.2rem' },
        medium: { icon: 32, text: '1.5rem' },
        large: { icon: 48, text: '2.5rem' },
        xlarge: { icon: 64, text: '3.5rem' }
    };

    return (
        <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1,
            cursor: 'pointer',
            '&:hover': {
                transform: 'scale(1.05)',
                transition: 'transform 0.3s ease'
            }
        }}>
            <Box sx={{
                background: 'linear-gradient(45deg, #d32f2f, #f44336)',
                borderRadius: '50%',
                p: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(211, 47, 47, 0.3)',
                animation: 'pulse 2s infinite'
            }}>
                <TravelExplore 
                    sx={{ 
                        fontSize: sizes[size].icon, 
                        color: 'white',
                        animation: 'rotate 3s linear infinite'
                    }} 
                />
            </Box>
            {showText && (
                <Typography 
                    variant="h4" 
                    component="span" 
                    sx={{ 
                        fontWeight: 700,
                        fontSize: sizes[size].text,
                        color: headerMode ? 'white' : 'transparent',
                        background: headerMode ? 'none' : 'linear-gradient(45deg, #d32f2f, #f44336)',
                        backgroundClip: headerMode ? 'initial' : 'text',
                        WebkitBackgroundClip: headerMode ? 'initial' : 'text',
                        WebkitTextFillColor: headerMode ? 'white' : 'transparent',
                        fontFamily: '"Poppins", sans-serif'
                    }}
                >
                    Yatri AI
                </Typography>
            )}
            <style jsx>{`
                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
                @keyframes rotate {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </Box>
    );
};

export default Logo;