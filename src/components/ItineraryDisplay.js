import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, Chip, IconButton, Fab, Tooltip } from '@mui/material';
import { Flight, Train, DirectionsCar, Save, Share, KeyboardArrowUp, LocationOn, Schedule, Restaurant, GetApp, Edit, Map, ExpandMore, PictureAsPdf } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import AttractionCard from './AttractionCard';
import { generateItineraryPDF } from '../utils/pdfGenerator';
import './ItineraryDisplay.css';

const ItineraryDisplay = ({ itinerary }) => {
    const { theme } = useTheme();
    const [expandedDay, setExpandedDay] = useState(null);
    const [showBackToTop, setShowBackToTop] = useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!itinerary) return null;

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getTravelIcon = () => {
        const mode = itinerary.travel_mode || 'flight';
        switch (mode.toLowerCase()) {
            case 'train': return <Train sx={{ color: '#E63946' }} />;
            case 'car': return <DirectionsCar sx={{ color: '#E63946' }} />;
            default: return <Flight sx={{ color: '#E63946' }} />;
        }
    };

    const getWeatherIcon = (condition) => {
        if (condition?.toLowerCase().includes('sunny')) return '☀️';
        if (condition?.toLowerCase().includes('cloud')) return '🌤️';
        if (condition?.toLowerCase().includes('rain')) return '🌧️';
        return '🌤️';
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            background: theme === 'dark'
                ? 'linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)'
                : 'linear-gradient(180deg, #fdfcfb 0%, #e2d1c3 50%, #fdfcfb 100%)',
            py: 4,
            px: { xs: 2, md: 4 },
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated Background Elements */}
            <Box sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0.1,
                pointerEvents: 'none',
                zIndex: 0
            }}>
                {['✈️', '🗺️', '🏖️', '🏔️', '🌍'].map((icon, index) => (
                    <motion.div
                        key={index}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, 20, -20, 0],
                            rotate: [0, 10, -10, 0]
                        }}
                        transition={{
                            duration: 15 + index * 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{
                            position: 'absolute',
                            fontSize: '2.5rem',
                            left: `${10 + index * 20}%`,
                            top: `${15 + index * 15}%`
                        }}
                    >
                        {icon}
                    </motion.div>
                ))}
            </Box>
            {/* Premium Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ position: 'relative', zIndex: 1 }}
            >
                <Card sx={{
                    mb: 6,
                    background: theme === 'dark'
                        ? 'rgba(255, 255, 255, 0.05)'
                        : 'rgba(255, 255, 255, 0.25)',
                    backdropFilter: 'blur(25px)',
                    WebkitBackdropFilter: 'blur(25px)',
                    borderRadius: '32px',
                    border: `2px solid`,
                    borderImage: 'linear-gradient(135deg, #E63946, #F77F00) 1',
                    boxShadow: '0 25px 80px rgba(230, 57, 70, 0.15)',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Gradient Border Effect */}
                    <Box sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: '32px',
                        padding: '2px',
                        background: 'linear-gradient(135deg, #E63946, #F77F00)',
                        zIndex: -1
                    }}>
                        <Box sx={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '30px',
                            background: theme === 'dark'
                                ? 'rgba(15, 23, 42, 0.95)'
                                : 'rgba(253, 252, 251, 0.95)'
                        }} />
                    </Box>
                    <CardContent sx={{ p: 5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 3, mb: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                >
                                    {getTravelIcon()}
                                </motion.div>
                                <Box>
                                    <Typography variant="h2" sx={{
                                        fontWeight: 800,
                                        background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                        fontSize: { xs: '2rem', md: '3rem' },
                                        lineHeight: 1.2
                                    }}>
                                        {itinerary.trip_details?.source || itinerary.source}
                                    </Typography>
                                    <motion.div
                                        animate={{ x: [0, 10, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        style={{ display: 'inline-block', margin: '0 16px' }}
                                    >
                                        <Typography variant="h2" sx={{ color: '#E63946', fontWeight: 800 }}>→</Typography>
                                    </motion.div>
                                    <Typography variant="h2" sx={{
                                        fontWeight: 800,
                                        background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        backgroundClip: 'text',
                                        fontSize: { xs: '2rem', md: '3rem' },
                                        lineHeight: 1.2
                                    }}>
                                        {itinerary.trip_details?.destination || itinerary.destination}
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                        
                        {/* Trip Stats */}
                        <Grid container spacing={3} sx={{ mb: 4 }}>
                            <Grid item xs={12} sm={4}>
                                <Box sx={{ textAlign: 'center', p: 2, borderRadius: '16px', background: 'rgba(230, 57, 70, 0.1)' }}>
                                    <Typography variant="h4" sx={{ color: '#E63946', fontWeight: 700 }}>5</Typography>
                                    <Typography variant="body2" sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Days</Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <Box sx={{ textAlign: 'center', p: 2, borderRadius: '16px', background: 'rgba(69, 123, 157, 0.1)' }}>
                                    <Typography variant="h4" sx={{ color: '#457B9D', fontWeight: 700 }}>₹15K</Typography>
                                    <Typography variant="body2" sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Est. Cost</Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <Box sx={{ textAlign: 'center', p: 2, borderRadius: '16px', background: 'rgba(241, 250, 238, 0.1)' }}>
                                    <Typography variant="h4" sx={{ color: '#10b981', fontWeight: 700 }}>350km</Typography>
                                    <Typography variant="body2" sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Distance</Typography>
                                </Box>
                            </Grid>
                        </Grid>

                        <Typography variant="h6" sx={{
                            color: theme === 'dark' ? '#d1d5db' : '#4b5563',
                            fontWeight: 400,
                            mb: 3,
                            lineHeight: 1.6
                        }}>
                            {itinerary.trip_details?.summary || itinerary.summary}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="contained"
                                    startIcon={<PictureAsPdf />}
                                    onClick={() => generateItineraryPDF(itinerary)}
                                    sx={{
                                        background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                        borderRadius: '16px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        px: 4,
                                        py: 1.5,
                                        boxShadow: '0 8px 32px rgba(230, 57, 70, 0.3)'
                                    }}
                                >
                                    Download PDF
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="contained"
                                    startIcon={<Save />}
                                    sx={{
                                        background: 'linear-gradient(135deg, #457B9D 0%, #1D3557 100%)',
                                        borderRadius: '16px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        px: 4,
                                        py: 1.5,
                                        boxShadow: '0 8px 32px rgba(69, 123, 157, 0.3)'
                                    }}
                                >
                                    Save Trip
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<Share />}
                                    sx={{
                                        borderColor: '#E63946',
                                        color: '#E63946',
                                        borderRadius: '16px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        px: 4,
                                        py: 1.5,
                                        borderWidth: '2px',
                                        '&:hover': {
                                            borderWidth: '2px',
                                            background: 'rgba(230, 57, 70, 0.1)'
                                        }
                                    }}
                                >
                                    Share
                                </Button>
                            </motion.div>
                        </Box>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Weather Carousel Section */}
            {itinerary.destination_weather && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ position: 'relative', zIndex: 1 }}
                >
                    <Box sx={{ mb: 6 }}>
                        <Typography variant="h4" gutterBottom sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            color: theme === 'dark' ? '#ffffff' : '#1f2937',
                            fontWeight: 700,
                            mb: 4,
                            fontSize: { xs: '1.8rem', md: '2.5rem' }
                        }}>
                            🌤️ 5-Day Weather Forecast
                        </Typography>
                        <Box sx={{
                            display: 'flex',
                            gap: 3,
                            overflowX: 'auto',
                            pb: 3,
                            '&::-webkit-scrollbar': { height: '8px' },
                            '&::-webkit-scrollbar-track': { background: 'rgba(0,0,0,0.1)', borderRadius: '4px' },
                            '&::-webkit-scrollbar-thumb': { background: 'linear-gradient(90deg, #E63946, #F77F00)', borderRadius: '4px' }
                        }}>
                            {itinerary.destination_weather.map((weather, index) => {
                                const getWeatherGradient = (condition) => {
                                    if (condition?.toLowerCase().includes('sunny')) return 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)';
                                    if (condition?.toLowerCase().includes('cloud')) return 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)';
                                    if (condition?.toLowerCase().includes('rain')) return 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)';
                                    return 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)';
                                };
                                
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        whileHover={{ scale: 1.08, y: -5 }}
                                    >
                                        <Card sx={{
                                            minWidth: 200,
                                            background: getWeatherGradient(weather.condition),
                                            borderRadius: '24px',
                                            boxShadow: '0 15px 40px rgba(0, 0, 0, 0.2)',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            overflow: 'hidden'
                                        }}>
                                            <Box sx={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                bottom: 0,
                                                background: 'rgba(255, 255, 255, 0.1)',
                                                backdropFilter: 'blur(10px)'
                                            }} />
                                            <CardContent sx={{ textAlign: 'center', p: 4, position: 'relative', zIndex: 1 }}>
                                                <Typography variant="h6" sx={{ color: 'white', mb: 2, fontWeight: 600 }}>
                                                    {weather.day}
                                                </Typography>
                                                <motion.div
                                                    animate={{ rotate: [0, 10, -10, 0] }}
                                                    transition={{ duration: 3, repeat: Infinity }}
                                                >
                                                    <Typography variant="h1" sx={{ fontSize: '3rem', mb: 2 }}>
                                                        {getWeatherIcon(weather.condition)}
                                                    </Typography>
                                                </motion.div>
                                                <Typography variant="h3" sx={{ color: 'white', fontWeight: 800, mb: 1 }}>
                                                    {weather.temp_celsius}°C
                                                </Typography>
                                                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
                                                    {weather.condition}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                );
                            })}
                        </Box>
                    </Box>
                </motion.div>
            )}

            {/* Interactive Attractions Gallery */}
            {itinerary.attractions && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{ position: 'relative', zIndex: 1 }}
                >
                    <Box sx={{ mb: 6 }}>
                        <Typography variant="h4" gutterBottom sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            color: theme === 'dark' ? '#ffffff' : '#1f2937',
                            fontWeight: 700,
                            mb: 4,
                            fontSize: { xs: '1.8rem', md: '2.5rem' }
                        }}>
                            🏛️ Top Attractions
                        </Typography>
                        <motion.div
                            drag="x"
                            dragConstraints={{ left: -800, right: 0 }}
                            style={{ display: 'flex', gap: 24, cursor: 'grab' }}
                            whileDrag={{ cursor: 'grabbing' }}
                        >
                            {itinerary.attractions.map((attraction, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    whileHover={{ 
                                        scale: 1.05, 
                                        rotateY: 5,
                                        transition: { duration: 0.3 }
                                    }}
                                    style={{ minWidth: 350, perspective: '1000px' }}
                                >
                                    <Card sx={{
                                        height: 400,
                                        background: theme === 'dark'
                                            ? 'rgba(255, 255, 255, 0.05)'
                                            : 'rgba(255, 255, 255, 0.25)',
                                        backdropFilter: 'blur(20px)',
                                        borderRadius: '24px',
                                        border: theme === 'dark'
                                            ? '1px solid rgba(255, 255, 255, 0.1)'
                                            : '1px solid rgba(0, 0, 0, 0.05)',
                                        boxShadow: '0 25px 80px rgba(0, 0, 0, 0.15)',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}>
                                        {/* Gradient Overlay */}
                                        <Box sx={{
                                            position: 'absolute',
                                            top: 0,
                                            left: 0,
                                            right: 0,
                                            height: '60%',
                                            background: 'linear-gradient(135deg, rgba(230,57,70,0.8) 0%, rgba(247,127,0,0.6) 100%)',
                                            zIndex: 1
                                        }} />
                                        
                                        <CardContent sx={{ p: 4, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', zIndex: 2 }}>
                                            <Box>
                                                <Typography variant="h5" sx={{
                                                    color: 'white',
                                                    fontWeight: 700,
                                                    mb: 2,
                                                    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                                                }}>
                                                    📍 {attraction.name || attraction}
                                                </Typography>
                                                {attraction.description && (
                                                    <Typography variant="body1" sx={{
                                                        color: 'rgba(255,255,255,0.9)',
                                                        mb: 3,
                                                        lineHeight: 1.6,
                                                        textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                                                    }}>
                                                        {attraction.description}
                                                    </Typography>
                                                )}
                                            </Box>
                                            
                                            <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
                                                <motion.div 
                                                    whileHover={{ scale: 1.05 }} 
                                                    whileTap={{ scale: 0.95 }}
                                                    style={{ flex: 1 }}
                                                >
                                                    <Button
                                                        variant="contained"
                                                        startIcon={<LocationOn />}
                                                        fullWidth
                                                        sx={{
                                                            background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                                            color: 'white',
                                                            borderRadius: '12px',
                                                            textTransform: 'none',
                                                            fontWeight: 600,
                                                            py: 1.5,
                                                            px: 3,
                                                            textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                                                            boxShadow: '0 4px 12px rgba(230, 57, 70, 0.3)',
                                                            '&:hover': {
                                                                background: 'linear-gradient(135deg, #D32F2F 0%, #E63946 100%)',
                                                                boxShadow: '0 6px 20px rgba(230, 57, 70, 0.4)',
                                                                transform: 'translateY(-1px)'
                                                            }
                                                        }}
                                                    >
                                                        View on Map
                                                    </Button>
                                                </motion.div>
                                                <motion.div 
                                                    whileHover={{ scale: 1.05 }} 
                                                    whileTap={{ scale: 0.95 }}
                                                    style={{ flex: 1 }}
                                                >
                                                    <Button
                                                        variant="outlined"
                                                        fullWidth
                                                        sx={{
                                                            background: 'rgba(255, 255, 255, 0.15)',
                                                            backdropFilter: 'blur(10px)',
                                                            color: 'black',
                                                            borderColor: 'rgba(255, 255, 255, 0.3)',
                                                            borderRadius: '12px',
                                                            textTransform: 'none',
                                                            fontWeight: 600,
                                                            py: 1.5,
                                                            px: 3,
                                                            textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                                                            '&:hover': {
                                                                background: 'rgba(255, 255, 255, 0.25)',
                                                                borderColor: 'rgba(255, 255, 255, 0.5)',
                                                                transform: 'translateY(-1px)'
                                                            }
                                                        }}
                                                    >
                                                        Add to Plan
                                                    </Button>
                                                </motion.div>
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    </Box>
                </motion.div>
            )}

            {/* Food Section */}
            {itinerary.famous_food && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h4" gutterBottom sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            color: theme === 'dark' ? '#ffffff' : '#1f2937',
                            fontWeight: 700,
                            mb: 3
                        }}>
                            🍽️ Famous Local Food
                        </Typography>
                        <Grid container spacing={3}>
                            {itinerary.famous_food.map((food, index) => (
                                <Grid item xs={12} sm={6} md={4} key={index}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        whileHover={{ scale: 1.02 }}
                                    >
                                        <Card sx={{
                                            height: '100%',
                                            background: theme === 'dark'
                                                ? 'rgba(255, 255, 255, 0.1)'
                                                : 'rgba(255, 255, 255, 0.8)',
                                            backdropFilter: 'blur(12px)',
                                            borderRadius: '16px',
                                            border: theme === 'dark'
                                                ? '1px solid rgba(255, 255, 255, 0.2)'
                                                : '1px solid rgba(0, 0, 0, 0.1)',
                                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                                        }}>
                                            <CardContent sx={{ p: 3 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                                    <Typography variant="h6" sx={{
                                                        color: theme === 'dark' ? '#ffffff' : '#1f2937',
                                                        fontWeight: 600
                                                    }}>
                                                        🍴 {food.name}
                                                    </Typography>
                                                </Box>
                                                {food.type && (
                                                    <Chip
                                                        label={food.type}
                                                        size="small"
                                                        sx={{
                                                            background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                                            color: 'white',
                                                            mb: 2,
                                                            fontWeight: 500
                                                        }}
                                                    />
                                                )}
                                                <Typography variant="body2" sx={{
                                                    color: theme === 'dark' ? '#d1d5db' : '#6b7280',
                                                    mb: 2,
                                                    lineHeight: 1.6
                                                }}>
                                                    {food.description}
                                                </Typography>
                                                {food.must_try_places && (
                                                    <Box>
                                                        <Typography variant="subtitle2" sx={{
                                                            color: '#E63946',
                                                            fontWeight: 600,
                                                            mb: 1
                                                        }}>
                                                            Must Try At:
                                                        </Typography>
                                                        {food.must_try_places.map((place, idx) => (
                                                            <Typography key={idx} variant="body2" sx={{
                                                                color: theme === 'dark' ? '#d1d5db' : '#6b7280',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: 1,
                                                                mb: 0.5
                                                            }}>
                                                                <Restaurant sx={{ fontSize: 16, color: '#E63946' }} />
                                                                {place}
                                                            </Typography>
                                                        ))}
                                                    </Box>
                                                )}
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </motion.div>
            )}

            {/* Interactive Timeline Itinerary */}
            {itinerary.detailed_itinerary && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    style={{ position: 'relative', zIndex: 1 }}
                >
                    <Box sx={{ mb: 6 }}>
                        <Typography variant="h4" gutterBottom sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 2,
                            color: theme === 'dark' ? '#ffffff' : '#1f2937',
                            fontWeight: 700,
                            mb: 4,
                            fontSize: { xs: '1.8rem', md: '2.5rem' }
                        }}>
                            📅 Day-by-Day Timeline
                        </Typography>
                        <Box sx={{ position: 'relative' }}>
                            {/* Animated Timeline Line */}
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: '100%' }}
                                transition={{ duration: 2, ease: "easeOut" }}
                                style={{
                                    position: 'absolute',
                                    left: '32px',
                                    top: '40px',
                                    width: '4px',
                                    background: 'linear-gradient(180deg, #E63946 0%, #F77F00 100%)',
                                    borderRadius: '2px',
                                    boxShadow: '0 0 20px rgba(230, 57, 70, 0.3)'
                                }}
                            />
                            {itinerary.detailed_itinerary.map((day, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                >
                                    <Card sx={{
                                        mb: 4,
                                        ml: 8,
                                        position: 'relative',
                                        background: theme === 'dark'
                                            ? 'rgba(255, 255, 255, 0.05)'
                                            : 'rgba(255, 255, 255, 0.25)',
                                        backdropFilter: 'blur(25px)',
                                        borderRadius: '24px',
                                        border: theme === 'dark'
                                            ? '1px solid rgba(255, 255, 255, 0.1)'
                                            : '1px solid rgba(0, 0, 0, 0.05)',
                                        boxShadow: expandedDay === index 
                                            ? '0 30px 100px rgba(230, 57, 70, 0.2)'
                                            : '0 15px 60px rgba(0, 0, 0, 0.1)',
                                        cursor: 'pointer',
                                        transition: 'all 0.4s ease',
                                        transform: expandedDay === index ? 'scale(1.02)' : 'scale(1)'
                                    }}>
                                        {/* Animated Timeline Dot */}
                                        <motion.div
                                            animate={{ 
                                                scale: expandedDay === index ? [1, 1.3, 1] : 1,
                                                boxShadow: expandedDay === index 
                                                    ? '0 0 30px rgba(230, 57, 70, 0.6)'
                                                    : '0 0 15px rgba(230, 57, 70, 0.3)'
                                            }}
                                            transition={{ duration: 0.3 }}
                                            style={{
                                                position: 'absolute',
                                                left: '-56px',
                                                top: '32px',
                                                width: '24px',
                                                height: '24px',
                                                borderRadius: '50%',
                                                background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                                border: '4px solid',
                                                borderColor: theme === 'dark' ? '#0f172a' : '#fdfcfb',
                                                zIndex: 2
                                            }}
                                        />
                                        
                                        <CardContent
                                            sx={{ p: 4, cursor: 'pointer' }}
                                            onClick={() => setExpandedDay(expandedDay === index ? null : index)}
                                        >
                                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                                                <Typography variant="h4" sx={{
                                                    background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                                    WebkitBackgroundClip: 'text',
                                                    WebkitTextFillColor: 'transparent',
                                                    backgroundClip: 'text',
                                                    fontWeight: 800,
                                                    fontSize: { xs: '1.5rem', md: '2rem' }
                                                }}>
                                                    Day {day.day}: {day.title}
                                                </Typography>
                                                <motion.div
                                                    animate={{ rotate: expandedDay === index ? 180 : 0 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <ExpandMore sx={{ color: '#E63946', fontSize: 32 }} />
                                                </motion.div>
                                            </Box>
                                            
                                            <AnimatePresence>
                                                {expandedDay === index && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                                    >
                                                        <Box sx={{ mt: 3 }}>
                                                            {day.activities?.map((activity, idx) => (
                                                                <motion.div
                                                                    key={idx}
                                                                    initial={{ opacity: 0, x: -20 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                                                                >
                                                                    <Box sx={{
                                                                        display: 'flex',
                                                                        alignItems: 'flex-start',
                                                                        gap: 3,
                                                                        mb: 3,
                                                                        p: 3,
                                                                        borderRadius: '16px',
                                                                        background: theme === 'dark'
                                                                            ? 'rgba(255, 255, 255, 0.05)'
                                                                            : 'rgba(230, 57, 70, 0.05)',
                                                                        border: theme === 'dark'
                                                                            ? '1px solid rgba(255, 255, 255, 0.1)'
                                                                            : '1px solid rgba(230, 57, 70, 0.1)',
                                                                        transition: 'all 0.3s ease',
                                                                        '&:hover': {
                                                                            background: theme === 'dark'
                                                                                ? 'rgba(255, 255, 255, 0.08)'
                                                                                : 'rgba(230, 57, 70, 0.08)',
                                                                            transform: 'translateX(8px)'
                                                                        }
                                                                    }}>
                                                                        <Schedule sx={{ color: '#E63946', mt: 0.5, fontSize: 24 }} />
                                                                        <Box sx={{ flex: 1 }}>
                                                                            <Typography variant="body1" sx={{
                                                                                color: theme === 'dark' ? '#f3f4f6' : '#1f2937',
                                                                                lineHeight: 1.7,
                                                                                fontWeight: 500
                                                                            }}>
                                                                                {activity}
                                                                            </Typography>
                                                                        </Box>
                                                                        <Button
                                                                            size="small"
                                                                            startIcon={<Map />}
                                                                            sx={{
                                                                                color: '#E63946',
                                                                                textTransform: 'none',
                                                                                fontWeight: 600,
                                                                                minWidth: 'auto'
                                                                            }}
                                                                        >
                                                                            Map
                                                                        </Button>
                                                                    </Box>
                                                                </motion.div>
                                                            ))}
                                                        </Box>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </Box>
                        
                        {/* CTA Section */}
                        <Box sx={{ textAlign: 'center', mt: 6 }}>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    variant="contained"
                                    size="large"
                                    startIcon={<PictureAsPdf />}
                                    onClick={() => generateItineraryPDF(itinerary)}
                                    sx={{
                                        background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                        borderRadius: '20px',
                                        px: 6,
                                        py: 3,
                                        textTransform: 'none',
                                        fontWeight: 700,
                                        fontSize: '1.2rem',
                                        boxShadow: '0 15px 40px rgba(230, 57, 70, 0.3)',
                                        '&:hover': {
                                            boxShadow: '0 20px 60px rgba(230, 57, 70, 0.4)'
                                        }
                                    }}
                                >
                                    Download PDF Itinerary
                                </Button>
                            </motion.div>
                        </Box>
                    </Box>
                </motion.div>
            )}

            {/* Floating Action Buttons */}
            <Box sx={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                zIndex: 1000
            }}>
                <AnimatePresence>
                    {showBackToTop && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                        >
                            <Tooltip title="Back to Top" placement="left">
                                <Fab
                                    onClick={scrollToTop}
                                    sx={{
                                        background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                        color: 'white',
                                        boxShadow: '0 8px 32px rgba(230, 57, 70, 0.3)',
                                        '&:hover': {
                                            background: 'linear-gradient(135deg, #D32F2F 0%, #E63946 100%)',
                                            transform: 'scale(1.1)'
                                        }
                                    }}
                                >
                                    <KeyboardArrowUp />
                                </Fab>
                            </Tooltip>
                        </motion.div>
                    )}
                </AnimatePresence>
                
                <Tooltip title="Edit Trip" placement="left">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Fab
                            sx={{
                                background: theme === 'dark'
                                    ? 'rgba(255, 255, 255, 0.1)'
                                    : 'rgba(255, 255, 255, 0.8)',
                                backdropFilter: 'blur(10px)',
                                color: '#E63946',
                                border: '1px solid rgba(230, 57, 70, 0.3)',
                                '&:hover': {
                                    background: 'rgba(230, 57, 70, 0.1)'
                                }
                            }}
                        >
                            <Edit />
                        </Fab>
                    </motion.div>
                </Tooltip>
            </Box>


        </Box>
    );
};

export default ItineraryDisplay;