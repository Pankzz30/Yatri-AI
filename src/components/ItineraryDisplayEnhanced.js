import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, Chip, IconButton, Fab, Tooltip, Modal, Tabs, Tab, Switch, FormControlLabel, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Slider } from '@mui/material';
import { Flight, Train, DirectionsCar, Save, Share, KeyboardArrowUp, LocationOn, Schedule, Restaurant, GetApp, Edit, Map, ExpandMore, AutoAwesome, Refresh, Chat, CalendarToday, FilterList, DragIndicator, Close, Tune, Analytics, Group } from '@mui/icons-material';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import AttractionCard from './AttractionCard';
import './ItineraryDisplay.css';

const ItineraryDisplayEnhanced = ({ itinerary }) => {
    const { theme } = useTheme();
    const [expandedDay, setExpandedDay] = useState(null);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [mapView, setMapView] = useState(false);
    const [customizeModal, setCustomizeModal] = useState(false);
    const [aiChatOpen, setAiChatOpen] = useState(false);
    const [foodFilter, setFoodFilter] = useState('All');
    const [tripBudget, setTripBudget] = useState(15000);
    const [tripDuration, setTripDuration] = useState(5);
    const [activities, setActivities] = useState(itinerary?.detailed_itinerary || []);
    const [showAnalytics, setShowAnalytics] = useState(false);
    const [collaborativeMode, setCollaborativeMode] = useState(false);

    useEffect(() => {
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
            case 'train': return <Train sx={{ color: '#E63946', fontSize: 40 }} />;
            case 'car': return <DirectionsCar sx={{ color: '#E63946', fontSize: 40 }} />;
            default: return <Flight sx={{ color: '#E63946', fontSize: 40 }} />;
        }
    };

    const getWeatherIcon = (condition) => {
        if (condition?.toLowerCase().includes('sunny')) return '☀️';
        if (condition?.toLowerCase().includes('cloud')) return '🌤️';
        if (condition?.toLowerCase().includes('rain')) return '🌧️';
        return '🌤️';
    };

    const getFoodGradient = (type) => {
        switch (type?.toLowerCase()) {
            case 'snacks': return '#fbbf24, #f59e0b';
            case 'street food': return '#ef4444, #dc2626';
            case 'main course': return '#10b981, #059669';
            default: return '#6b7280, #4b5563';
        }
    };

    const getFoodEmoji = (type) => {
        switch (type?.toLowerCase()) {
            case 'snacks': return '🥨';
            case 'street food': return '🌮';
            case 'main course': return '🍛';
            default: return '🍴';
        }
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

            {/* Premium Hero Section with Enhanced Features */}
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
                        
                        {/* Enhanced Trip Stats */}
                        <Grid container spacing={3} sx={{ mb: 4 }}>
                            <Grid item xs={6} sm={3}>
                                <motion.div whileHover={{ scale: 1.05 }}>
                                    <Box sx={{ textAlign: 'center', p: 2, borderRadius: '16px', background: 'rgba(230, 57, 70, 0.1)', cursor: 'pointer' }}>
                                        <Typography variant="h4" sx={{ color: '#E63946', fontWeight: 700 }}>{tripDuration}</Typography>
                                        <Typography variant="body2" sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Days</Typography>
                                    </Box>
                                </motion.div>
                            </Grid>
                            <Grid item xs={6} sm={3}>
                                <motion.div whileHover={{ scale: 1.05 }}>
                                    <Box sx={{ textAlign: 'center', p: 2, borderRadius: '16px', background: 'rgba(69, 123, 157, 0.1)', cursor: 'pointer' }}>
                                        <Typography variant="h4" sx={{ color: '#457B9D', fontWeight: 700 }}>₹{(tripBudget/1000).toFixed(0)}K</Typography>
                                        <Typography variant="body2" sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Budget</Typography>
                                    </Box>
                                </motion.div>
                            </Grid>
                            <Grid item xs={6} sm={3}>
                                <motion.div whileHover={{ scale: 1.05 }}>
                                    <Box sx={{ textAlign: 'center', p: 2, borderRadius: '16px', background: 'rgba(241, 250, 238, 0.1)', cursor: 'pointer' }}>
                                        <Typography variant="h4" sx={{ color: '#10b981', fontWeight: 700 }}>350km</Typography>
                                        <Typography variant="body2" sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Distance</Typography>
                                    </Box>
                                </motion.div>
                            </Grid>
                            <Grid item xs={6} sm={3}>
                                <motion.div whileHover={{ scale: 1.05 }}>
                                    <Box sx={{ textAlign: 'center', p: 2, borderRadius: '16px', background: 'rgba(168, 85, 247, 0.1)', cursor: 'pointer' }}>
                                        <Typography variant="h4" sx={{ color: '#a855f7', fontWeight: 700 }}>22°C</Typography>
                                        <Typography variant="body2" sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Avg Weather</Typography>
                                    </Box>
                                </motion.div>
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

                        {/* Enhanced Action Buttons */}
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="contained"
                                    startIcon={<Tune />}
                                    onClick={() => setCustomizeModal(true)}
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
                                    Customize Trip
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<Map />}
                                    onClick={() => setMapView(!mapView)}
                                    sx={{
                                        borderColor: '#457B9D',
                                        color: '#457B9D',
                                        borderRadius: '16px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        px: 4,
                                        py: 1.5,
                                        borderWidth: '2px',
                                        '&:hover': {
                                            borderWidth: '2px',
                                            background: 'rgba(69, 123, 157, 0.1)'
                                        }
                                    }}
                                >
                                    {mapView ? 'List View' : 'Map View'}
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<Analytics />}
                                    onClick={() => setShowAnalytics(true)}
                                    sx={{
                                        borderColor: '#10b981',
                                        color: '#10b981',
                                        borderRadius: '16px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        px: 4,
                                        py: 1.5,
                                        borderWidth: '2px',
                                        '&:hover': {
                                            borderWidth: '2px',
                                            background: 'rgba(16, 185, 129, 0.1)'
                                        }
                                    }}
                                >
                                    Insights
                                </Button>
                            </motion.div>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={collaborativeMode}
                                        onChange={(e) => setCollaborativeMode(e.target.checked)}
                                        sx={{
                                            '& .MuiSwitch-switchBase.Mui-checked': {
                                                color: '#E63946'
                                            },
                                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                                backgroundColor: '#E63946'
                                            }
                                        }}
                                    />
                                }
                                label={<Typography sx={{ color: theme === 'dark' ? '#d1d5db' : '#4b5563', fontWeight: 500 }}>Collaborate</Typography>}
                            />
                        </Box>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Enhanced Weather Section */}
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
                            🌤️ Live Weather Forecast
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
                                        <Tooltip title={`Humidity: 65%, Wind: 12 km/h, UV Index: 6`} placement="top">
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
                                        </Tooltip>
                                    </motion.div>
                                );
                            })}
                        </Box>
                    </Box>
                </motion.div>
            )}

            {/* Enhanced Food Section with Filters */}
            {itinerary.famous_food && (
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    style={{ position: 'relative', zIndex: 1 }}
                >
                    <Box sx={{ mb: 6 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                            <Typography variant="h4" sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                color: theme === 'dark' ? '#ffffff' : '#1f2937',
                                fontWeight: 700,
                                fontSize: { xs: '1.8rem', md: '2.5rem' }
                            }}>
                                🍽️ Local Food Experience
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                {['All', 'Snacks', 'Street Food', 'Main Course'].map((filter) => (
                                    <motion.div key={filter} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                        <Chip
                                            label={filter}
                                            onClick={() => setFoodFilter(filter)}
                                            sx={{
                                                background: foodFilter === filter 
                                                    ? 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)'
                                                    : theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                                                color: foodFilter === filter ? 'white' : theme === 'dark' ? '#d1d5db' : '#4b5563',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                '&:hover': {
                                                    background: foodFilter === filter 
                                                        ? 'linear-gradient(135deg, #D32F2F 0%, #E63946 100%)'
                                                        : 'rgba(230, 57, 70, 0.1)'
                                                }
                                            }}
                                        />
                                    </motion.div>
                                ))}
                            </Box>
                        </Box>
                        <Grid container spacing={3}>
                            {itinerary.famous_food
                                .filter(food => foodFilter === 'All' || food.type === foodFilter)
                                .map((food, index) => (
                                <Grid item xs={12} sm={6} md={4} key={index}>
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        whileHover={{ 
                                            scale: 1.02,
                                            rotateY: 2,
                                            transition: { duration: 0.3 }
                                        }}
                                        style={{ perspective: '1000px' }}
                                    >
                                        <Card sx={{
                                            height: 320,
                                            background: theme === 'dark'
                                                ? 'rgba(255, 255, 255, 0.05)'
                                                : 'rgba(255, 255, 255, 0.25)',
                                            backdropFilter: 'blur(20px)',
                                            borderRadius: '20px',
                                            border: theme === 'dark'
                                                ? '1px solid rgba(255, 255, 255, 0.1)'
                                                : '1px solid rgba(0, 0, 0, 0.05)',
                                            boxShadow: '0 15px 60px rgba(0, 0, 0, 0.1)',
                                            cursor: 'pointer',
                                            position: 'relative',
                                            overflow: 'hidden'
                                        }}>
                                            {/* Food Image Placeholder */}
                                            <Box sx={{
                                                height: '40%',
                                                background: `linear-gradient(135deg, ${getFoodGradient(food.type)})`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: '3rem'
                                            }}>
                                                {getFoodEmoji(food.type)}
                                            </Box>
                                            <CardContent sx={{ p: 3, height: '60%', display: 'flex', flexDirection: 'column' }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                                                    <Typography variant="h6" sx={{
                                                        color: theme === 'dark' ? '#ffffff' : '#1f2937',
                                                        fontWeight: 700
                                                    }}>
                                                        {food.name}
                                                    </Typography>
                                                    {food.type && (
                                                        <Chip
                                                            label={food.type}
                                                            size="small"
                                                            sx={{
                                                                background: `linear-gradient(135deg, ${getFoodGradient(food.type)})`,
                                                                color: 'white',
                                                                fontWeight: 500,
                                                                fontSize: '0.75rem'
                                                            }}
                                                        />
                                                    )}
                                                </Box>
                                                <Typography variant="body2" sx={{
                                                    color: theme === 'dark' ? '#d1d5db' : '#6b7280',
                                                    mb: 2,
                                                    lineHeight: 1.6,
                                                    flex: 1,
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden'
                                                }}>
                                                    {food.description}
                                                </Typography>
                                                {food.must_try_places && (
                                                    <Button
                                                        variant="outlined"
                                                        size="small"
                                                        startIcon={<LocationOn />}
                                                        onClick={() => window.open(`https://maps.google.com/search/${food.name} near ${itinerary.destination}`, '_blank')}
                                                        sx={{
                                                            borderColor: '#E63946',
                                                            color: '#E63946',
                                                            borderRadius: '12px',
                                                            textTransform: 'none',
                                                            fontWeight: 600,
                                                            mt: 'auto'
                                                        }}
                                                    >
                                                        Find Nearby
                                                    </Button>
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

            {/* AI Assistant & Enhanced Action Buttons */}
            <Box sx={{
                position: 'fixed',
                bottom: 24,
                right: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                zIndex: 1000
            }}>
                {/* AI Quick Actions */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                    <Tooltip title="Auto-Plan Day" placement="left">
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Fab
                                size="small"
                                sx={{
                                    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
                                    color: 'white',
                                    boxShadow: '0 4px 20px rgba(168, 85, 247, 0.3)'
                                }}
                            >
                                <AutoAwesome />
                            </Fab>
                        </motion.div>
                    </Tooltip>
                    <Tooltip title="Regenerate Itinerary" placement="left">
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Fab
                                size="small"
                                sx={{
                                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                    color: 'white',
                                    boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)'
                                }}
                            >
                                <Refresh />
                            </Fab>
                        </motion.div>
                    </Tooltip>
                    <Tooltip title="Ask Yatri AI" placement="left">
                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Fab
                                size="small"
                                onClick={() => setAiChatOpen(true)}
                                sx={{
                                    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                                    color: 'white',
                                    boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)'
                                }}
                            >
                                <Chat />
                            </Fab>
                        </motion.div>
                    </Tooltip>
                </Box>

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
                
                <Tooltip title="Save & Export" placement="left">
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
                            <GetApp />
                        </Fab>
                    </motion.div>
                </Tooltip>
            </Box>

            {/* Modals and Dialogs */}
            {/* Customize Trip Modal */}
            <Dialog
                open={customizeModal}
                onClose={() => setCustomizeModal(false)}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        background: theme === 'dark'
                            ? 'rgba(15, 23, 42, 0.95)'
                            : 'rgba(253, 252, 251, 0.95)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '24px',
                        border: theme === 'dark'
                            ? '1px solid rgba(255, 255, 255, 0.1)'
                            : '1px solid rgba(0, 0, 0, 0.05)'
                    }
                }}
            >
                <DialogTitle sx={{
                    color: theme === 'dark' ? '#ffffff' : '#1f2937',
                    fontWeight: 700,
                    fontSize: '1.5rem'
                }}>
                    Customize Your Trip
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ py: 2 }}>
                        <Typography gutterBottom sx={{ color: theme === 'dark' ? '#d1d5db' : '#4b5563', fontWeight: 600 }}>
                            Trip Duration: {tripDuration} days
                        </Typography>
                        <Slider
                            value={tripDuration}
                            onChange={(e, value) => setTripDuration(value)}
                            min={3}
                            max={14}
                            marks
                            valueLabelDisplay="auto"
                            sx={{
                                color: '#E63946',
                                mb: 4
                            }}
                        />
                        <Typography gutterBottom sx={{ color: theme === 'dark' ? '#d1d5db' : '#4b5563', fontWeight: 600 }}>
                            Budget: ₹{tripBudget.toLocaleString()}
                        </Typography>
                        <Slider
                            value={tripBudget}
                            onChange={(e, value) => setTripBudget(value)}
                            min={5000}
                            max={50000}
                            step={1000}
                            valueLabelDisplay="auto"
                            sx={{
                                color: '#E63946'
                            }}
                        />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={() => setCustomizeModal(false)} sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={() => setCustomizeModal(false)}
                        sx={{
                            background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                            borderRadius: '12px',
                            textTransform: 'none',
                            fontWeight: 600
                        }}
                    >
                        Apply Changes
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Analytics Modal */}
            <Dialog
                open={showAnalytics}
                onClose={() => setShowAnalytics(false)}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: {
                        background: theme === 'dark'
                            ? 'rgba(15, 23, 42, 0.95)'
                            : 'rgba(253, 252, 251, 0.95)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '24px',
                        border: theme === 'dark'
                            ? '1px solid rgba(255, 255, 255, 0.1)'
                            : '1px solid rgba(0, 0, 0, 0.05)'
                    }
                }}
            >
                <DialogTitle sx={{
                    color: theme === 'dark' ? '#ffffff' : '#1f2937',
                    fontWeight: 700,
                    fontSize: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2
                }}>
                    <Analytics /> Trip Insights & Analytics
                </DialogTitle>
                <DialogContent>
                    <Grid container spacing={3} sx={{ py: 2 }}>
                        <Grid item xs={12} md={6}>
                            <Card sx={{
                                background: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '16px',
                                p: 3
                            }}>
                                <Typography variant="h6" sx={{ color: theme === 'dark' ? '#ffffff' : '#1f2937', mb: 2 }}>
                                    Activity Breakdown
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Sightseeing</Typography>
                                        <Typography sx={{ color: '#E63946', fontWeight: 600 }}>40%</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Food & Dining</Typography>
                                        <Typography sx={{ color: '#F77F00', fontWeight: 600 }}>30%</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Adventure</Typography>
                                        <Typography sx={{ color: '#10b981', fontWeight: 600 }}>20%</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Relaxation</Typography>
                                        <Typography sx={{ color: '#3b82f6', fontWeight: 600 }}>10%</Typography>
                                    </Box>
                                </Box>
                            </Card>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Card sx={{
                                background: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '16px',
                                p: 3
                            }}>
                                <Typography variant="h6" sx={{ color: theme === 'dark' ? '#ffffff' : '#1f2937', mb: 2 }}>
                                    Trip Highlights
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Box sx={{ p: 2, borderRadius: '12px', background: 'rgba(230, 57, 70, 0.1)' }}>
                                        <Typography sx={{ color: '#E63946', fontWeight: 600 }}>🌟 Best Weather Day</Typography>
                                        <Typography sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Day 3 - Perfect for outdoor activities</Typography>
                                    </Box>
                                    <Box sx={{ p: 2, borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)' }}>
                                        <Typography sx={{ color: '#10b981', fontWeight: 600 }}>💰 Budget Friendly</Typography>
                                        <Typography sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>15% under estimated budget</Typography>
                                    </Box>
                                    <Box sx={{ p: 2, borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)' }}>
                                        <Typography sx={{ color: '#3b82f6', fontWeight: 600 }}>⏱️ Optimal Timing</Typography>
                                        <Typography sx={{ color: theme === 'dark' ? '#d1d5db' : '#6b7280' }}>Minimal travel time between locations</Typography>
                                    </Box>
                                </Box>
                            </Card>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button
                        onClick={() => setShowAnalytics(false)}
                        variant="contained"
                        sx={{
                            background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                            borderRadius: '12px',
                            textTransform: 'none',
                            fontWeight: 600
                        }}
                    >
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default ItineraryDisplayEnhanced;