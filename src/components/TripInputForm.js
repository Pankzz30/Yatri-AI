import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Typography, Grid, Autocomplete, CircularProgress } from '@mui/material';
import { FlightTakeoff, FlightLand, TravelExplore, Explore } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const TripInputForm = ({ onSubmit, loading, initialSource = '', initialDestination = '' }) => {
    const [source, setSource] = useState(initialSource);
    const [destination, setDestination] = useState(initialDestination);
    const { theme } = useTheme();

    // Update form values when initial values change (from URL parameters)
    useEffect(() => {
        setSource(initialSource);
        setDestination(initialDestination);
    }, [initialSource, initialDestination]);

    const popularCities = [
        'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad',
        'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur',
        'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad',
        'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik',
        'Goa', 'Kerala', 'Manali', 'Shimla', 'Darjeeling', 'Ooty'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (source.trim() && destination.trim()) {
            // Update URL parameters when form is submitted
            const url = new URL(window.location);
            url.searchParams.set('from', source.trim());
            url.searchParams.set('to', destination.trim());
            window.history.pushState({}, '', url);
            
            onSubmit(source.trim(), destination.trim());
        }
    };

    return (
        <Box>
            <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid item xs={12} md={5}>
                        <Autocomplete
                            freeSolo
                            options={popularCities}
                            value={source}
                            onInputChange={(event, newValue) => setSource(newValue || '')}
                            disabled={loading}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="From"
                                    placeholder="Enter departure city"
                                    fullWidth
                                    size="large"
                                    InputProps={{
                                        ...params.InputProps,
                                        startAdornment: <FlightTakeoff sx={{ mr: 1, color: '#E63946' }} />,
                                        sx: {
                                            height: '64px',
                                            fontSize: '1.1rem',
                                            fontWeight: 500,
                                            backgroundColor: theme === 'dark' 
                                                ? 'rgba(29, 53, 87, 0.3)'
                                                : 'rgba(255, 255, 255, 0.9)',
                                            color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                            borderRadius: '16px',
                                            backdropFilter: 'blur(10px)',
                                            '& .MuiOutlinedInput-notchedOutline': {
                                                borderColor: theme === 'dark' 
                                                    ? 'rgba(241, 250, 238, 0.2)'
                                                    : 'rgba(230, 57, 70, 0.2)',
                                                borderWidth: '2px',
                                                borderRadius: '16px'
                                            },
                                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                                borderColor: '#E63946',
                                                borderWidth: '2px'
                                            },
                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                borderColor: '#E63946',
                                                borderWidth: '3px',
                                                boxShadow: '0 0 0 4px rgba(230, 57, 70, 0.1)'
                                            },
                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                        }
                                    }}
                                    InputLabelProps={{
                                        sx: { 
                                            color: '#000000',
                                            fontSize: '1.1rem',
                                            fontWeight: 600,
                                            textShadow: '0 1px 3px rgba(255,255,255,0.8)',
                                            '&.Mui-focused': {
                                                color: '#000000'
                                            }
                                        }
                                    }}
                                />
                            )}
                        />
                    </Grid>
                    <Grid item xs={12} md={5}>
                        <Autocomplete
                            freeSolo
                            options={popularCities}
                            value={destination}
                            onInputChange={(event, newValue) => setDestination(newValue || '')}
                            disabled={loading}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="To"
                                    placeholder="Enter destination city"
                                    fullWidth
                                    size="large"
                                    InputProps={{
                                        ...params.InputProps,
                                        startAdornment: <FlightLand sx={{ mr: 1, color: '#E63946' }} />,
                                        sx: {
                                            height: '64px',
                                            fontSize: '1.1rem',
                                            fontWeight: 500,
                                            backgroundColor: theme === 'dark' 
                                                ? 'rgba(29, 53, 87, 0.3)'
                                                : 'rgba(255, 255, 255, 0.9)',
                                            color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                            borderRadius: '16px',
                                            backdropFilter: 'blur(10px)',
                                            '& .MuiOutlinedInput-notchedOutline': {
                                                borderColor: theme === 'dark' 
                                                    ? 'rgba(241, 250, 238, 0.2)'
                                                    : 'rgba(230, 57, 70, 0.2)',
                                                borderWidth: '2px',
                                                borderRadius: '16px'
                                            },
                                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                                borderColor: '#E63946',
                                                borderWidth: '2px'
                                            },
                                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                                borderColor: '#E63946',
                                                borderWidth: '3px',
                                                boxShadow: '0 0 0 4px rgba(230, 57, 70, 0.1)'
                                            },
                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                        }
                                    }}
                                    InputLabelProps={{
                                        sx: { 
                                            color: '#000000',
                                            fontSize: '1.1rem',
                                            fontWeight: 600,
                                            textShadow: '0 1px 3px rgba(255,255,255,0.8)',
                                            '&.Mui-focused': {
                                                color: '#000000'
                                            }
                                        }
                                    }}
                                />
                            )}
                        />
                    </Grid>
                    <Grid item xs={12} md={2}>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                fullWidth
                                disabled={loading || !source.trim() || !destination.trim()}
                                startIcon={
                                    loading ? (
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        >
                                            <Explore />
                                        </motion.div>
                                    ) : (
                                        <TravelExplore />
                                    )
                                }
                                sx={{
                                    height: '68px',
                                    fontSize: '1.3rem',
                                    fontWeight: 700,
                                    background: 'linear-gradient(135deg, #E63946 0%, #F77F00 50%, #FF6B6B 100%)',
                                    color: 'white',
                                    borderRadius: '20px',
                                    textTransform: 'none',
                                    fontFamily: 'Inter',
                                    boxShadow: '0 12px 40px rgba(230, 57, 70, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1) inset',
                                    border: 'none',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: 0,
                                        left: '-100%',
                                        width: '100%',
                                        height: '100%',
                                        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
                                        transition: 'left 0.6s ease'
                                    },
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #D32F2F 0%, #E63946 50%, #FF5722 100%)',
                                        boxShadow: '0 16px 50px rgba(230, 57, 70, 0.6), 0 0 30px rgba(230, 57, 70, 0.3)',
                                        transform: 'translateY(-3px) scale(1.02)',
                                        '&::before': {
                                            left: '100%'
                                        }
                                    },
                                    '&:active': {
                                        transform: 'translateY(-1px) scale(1.01)'
                                    },
                                    '&:disabled': {
                                        background: theme === 'dark' ? 'linear-gradient(135deg, #555555, #666666)' : 'linear-gradient(135deg, #cccccc, #dddddd)',
                                        color: theme === 'dark' ? '#888888' : '#999999',
                                        boxShadow: 'none'
                                    },
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                            >
                                {loading ? '✈️ Planning Your Journey...' : '🚀 Plan My Trip'}
                            </Button>
                        </motion.div>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
};

export default TripInputForm;