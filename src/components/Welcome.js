import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Container, Paper, Fade, Slide, Chip, IconButton, Switch, FormControlLabel } from '@mui/material';
import { LocationOn, Flight, Train, DirectionsCar, WbSunny, Explore, FamilyRestroom, Favorite, DarkMode, LightMode } from '@mui/icons-material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import TripInputForm from './TripInputForm';
import DestinationCard from './DestinationCard';
import VideoBackground from './VideoBackground';
import { useTheme } from '../contexts/ThemeContext';

const Welcome = ({ onTripSubmit, loading }) => {
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [urlSource, setUrlSource] = useState('');
    const [urlDestination, setUrlDestination] = useState('');
    const { theme, toggleTheme } = useTheme();
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 300], [0, -50]);
    const y2 = useTransform(scrollY, [0, 300], [0, -100]);
    
    const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
    const [featuresRef, featuresInView] = useInView({ threshold: 0.1, triggerOnce: true });
    const [destinationsRef, destinationsInView] = useInView({ threshold: 0.1, triggerOnce: true });

    // Check for URL parameters on component mount
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const fromParam = urlParams.get('from');
        const toParam = urlParams.get('to');
        
        if (fromParam) setUrlSource(fromParam);
        if (toParam) setUrlDestination(toParam);
    }, []);

    // Handle destination card clicks
    const handleDestinationClick = (destinationName) => {
        const source = 'Pune';
        const destination = destinationName;
        
        // Update URL parameters
        const url = new URL(window.location);
        url.searchParams.set('from', source);
        url.searchParams.set('to', destination);
        window.history.pushState({}, '', url);
        
        // Update state to populate form
        setUrlSource(source);
        setUrlDestination(destination);
        
        // Show a brief notification
        const notification = document.createElement('div');
        notification.innerHTML = `🎆 Planning trip from ${source} to ${destination}!`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 24px;
            background: linear-gradient(45deg, #D32F2F, #F44336);
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-weight: 600;
            z-index: 2000;
            box-shadow: 0 4px 12px rgba(211, 47, 47, 0.3);
            animation: slideIn 0.3s ease-out;
        `;
        
        // Add animation keyframes
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 2500);
        
        // Scroll to trip input form with a slight delay
        setTimeout(() => {
            const tripFormElement = document.getElementById('trip-input-form');
            if (tripFormElement) {
                tripFormElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 500);
    };
    const popularDestinations = [
        {
            name: 'Goa',
            description: 'Beautiful beaches and vibrant nightlife',
            image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop',
            category: 'beach',
            weather: '28°C',
            duration: '3-5 days',
            budget: '₹15,000'
        },
        {
            name: 'Jaipur',
            description: 'The Pink City with royal palaces',
            image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=300&fit=crop',
            category: 'heritage',
            weather: '25°C',
            duration: '2-3 days',
            budget: '₹12,000'
        },
        {
            name: 'Kerala',
            description: 'Gods Own Country with backwaters',
            image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop',
            category: 'nature',
            weather: '26°C',
            duration: '4-6 days',
            budget: '₹18,000'
        },
        {
            name: 'Manali',
            description: 'Hill station with snow-capped mountains',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
            category: 'adventure',
            weather: '15°C',
            duration: '3-4 days',
            budget: '₹14,000'
        },
        {
            name: 'Mumbai',
            description: 'The city that never sleeps',
            image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop',
            category: 'city',
            weather: '29°C',
            duration: '2-3 days',
            budget: '₹16,000'
        },
        {
            name: 'Delhi',
            description: 'Rich history and vibrant culture',
            image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop',
            category: 'heritage',
            weather: '24°C',
            duration: '2-4 days',
            budget: '₹13,000'
        }
    ];

    const filters = [
        { id: 'all', label: 'All', icon: <Explore /> },
        { id: 'beach', label: 'Beach', icon: <WbSunny /> },
        { id: 'heritage', label: 'Heritage', icon: <LocationOn /> },
        { id: 'adventure', label: 'Adventure', icon: <Explore /> },
        { id: 'nature', label: 'Nature', icon: <LocationOn /> },
        { id: 'city', label: 'City', icon: <LocationOn /> }
    ];

    const filteredDestinations = selectedFilter === 'all' 
        ? popularDestinations 
        : popularDestinations.filter(dest => dest.category === selectedFilter);

    const features = [
        { icon: <Flight />, title: 'Flights', desc: 'Best flight deals' },
        { icon: <Train />, title: 'Trains', desc: 'Comfortable journeys' },
        { icon: <DirectionsCar />, title: 'Cabs', desc: 'Door-to-door service' },
        { icon: <LocationOn />, title: 'Hotels', desc: 'Perfect stays' }
    ];

    return (
        <Box sx={{ 
            backgroundColor: theme === 'dark' ? '#121212' : '#ffffff',
            minHeight: '100vh',
            position: 'relative',
            transition: 'background-color 0.3s ease'
        }}>
            {/* Theme Toggle */}
            <Box sx={{ position: 'fixed', top: 80, right: 24, zIndex: 1000 }}>
                <FormControlLabel
                    control={
                        <Switch
                            checked={theme === 'dark'}
                            onChange={toggleTheme}
                            icon={<LightMode />}
                            checkedIcon={<DarkMode />}
                            sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': {
                                    color: '#D32F2F'
                                },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                    backgroundColor: '#D32F2F'
                                }
                            }}
                        />
                    }
                    label=""
                />
            </Box>
            


            {/* Enhanced Hero Section with Interactive Video Background */}
            <VideoBackground theme={theme} videoSrc="/videos/travel-background.mp4">
                <Box 
                    ref={heroRef}
                    sx={{
                        position: 'relative',
                        minHeight: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        zIndex: 4
                    }}
                >

                    <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 5 }}>
                    <Box sx={{ textAlign: 'center' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <Typography 
                                variant="h1" 
                                sx={{ 
                                    fontFamily: 'Inter, Poppins',
                                    fontWeight: 800, 
                                    color: '#ffffff',
                                    mb: 3,
                                    fontSize: { xs: '3rem', md: '4.5rem', lg: '5.5rem' },
                                    lineHeight: 1.1,
                                    letterSpacing: '0.02em',
                                    textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 0 10px rgba(255,255,255,0.3)',
                                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                                }}
                            >
                                Plan Your Perfect Trip
                            </Typography>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        >
                            <Typography 
                                variant="h4" 
                                sx={{ 
                                    mb: 2,
                                    maxWidth: 700, 
                                    mx: 'auto',
                                    color: '#ffffff',
                                    fontWeight: 600,
                                    fontSize: { xs: '1.5rem', md: '2rem' },
                                    fontFamily: 'Inter',
                                    opacity: 0.95,
                                    textShadow: '0 2px 8px rgba(0,0,0,0.7)'
                                }}
                            >
                                Discover. Plan. Travel Smart with Yatri AI 🚀
                            </Typography>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        >
                            <Typography 
                                variant="h6" 
                                sx={{ 
                                    mb: 8, 
                                    maxWidth: 600, 
                                    mx: 'auto',
                                    color: 'rgba(255, 255, 255, 0.9)',
                                    fontWeight: 400,
                                    fontSize: { xs: '1.1rem', md: '1.3rem' },
                                    textShadow: '0 1px 4px rgba(0,0,0,0.6)'
                                }}
                            >
                                Your AI-powered travel companion for seamless journeys across India
                            </Typography>
                        </motion.div>
                        
                        {/* Enhanced Glassmorphism Trip Input Form */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={heroInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                        >
                            <Paper sx={{
                                p: { xs: 4, md: 6 },
                                mb: 4,
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                                borderRadius: '24px',
                                border: '1px solid rgba(255, 255, 255, 0.3)',
                                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                                maxWidth: 1000,
                                mx: 'auto',
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 12px 48px rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.1)',
                                    background: 'rgba(255, 255, 255, 0.25)'
                                }
                            }}>
                                <div id="trip-input-form">
                                    <TripInputForm 
                                        onSubmit={onTripSubmit} 
                                        loading={loading}
                                        initialSource={urlSource}
                                        initialDestination={urlDestination}
                                    />
                                </div>
                            </Paper>
                        </motion.div>
                    </Box>
                    </Container>
                </Box>
            </VideoBackground>
            
            <Container maxWidth="lg">
                <Box sx={{ py: { xs: 6, md: 10 } }}>
                    
                    <motion.div
                        ref={featuresRef}
                        initial={{ opacity: 0, y: 50 }}
                        animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <Box sx={{ mb: 10 }}>
                            <Typography 
                                variant="h2" 
                                component="h2" 
                                sx={{ 
                                    mb: 3, 
                                    fontWeight: 800, 
                                    color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                                    textAlign: 'center',
                                    fontFamily: 'Inter'
                                }}
                            >
                                Why Choose Yatri AI?
                            </Typography>
                            <Typography 
                                variant="h6" 
                                sx={{ 
                                    mb: 8, 
                                    textAlign: 'center',
                                    color: theme === 'dark' ? '#A8DADC' : '#457B9D',
                                    maxWidth: 600,
                                    mx: 'auto',
                                    fontWeight: 400
                                }}
                            >
                                Experience the future of travel planning with our AI-powered platform
                            </Typography>
                            <Grid container spacing={4} justifyContent="center">
                                {features.map((feature, index) => (
                                    <Grid item xs={12} sm={6} md={3} key={index}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={featuresInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                                            whileHover={{ 
                                                y: -8,
                                                transition: { duration: 0.3, ease: "easeOut" }
                                            }}
                                        >
                                            <Paper 
                                                elevation={0}
                                                sx={{ 
                                                    p: { xs: 3, md: 4 }, 
                                                    textAlign: 'center',
                                                    background: theme === 'dark' 
                                                        ? 'rgba(29, 53, 87, 0.3)'
                                                        : 'rgba(255, 255, 255, 0.8)',
                                                    backdropFilter: 'blur(10px)',
                                                    borderRadius: '20px',
                                                    border: theme === 'dark' 
                                                        ? '1px solid rgba(241, 250, 238, 0.1)'
                                                        : '1px solid rgba(255, 255, 255, 0.5)',
                                                    boxShadow: theme === 'dark' 
                                                        ? '0 4px 20px rgba(0,0,0,0.2)'
                                                        : '0 4px 20px rgba(230, 57, 70, 0.08)',
                                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                                    cursor: 'pointer',
                                                    '&:hover': {
                                                        boxShadow: theme === 'dark' 
                                                            ? '0 12px 40px rgba(230, 57, 70, 0.2)'
                                                            : '0 12px 40px rgba(230, 57, 70, 0.15)',
                                                        background: theme === 'dark' 
                                                            ? 'rgba(29, 53, 87, 0.4)'
                                                            : 'rgba(255, 255, 255, 0.9)'
                                                    }
                                                }}
                                            >
                                                <motion.div
                                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <Box sx={{ 
                                                        color: '#E63946', 
                                                        mb: 3,
                                                        '& svg': { fontSize: '3.5rem' }
                                                    }}>
                                                        {feature.icon}
                                                    </Box>
                                                </motion.div>
                                                <Typography variant="h5" gutterBottom sx={{ 
                                                    fontWeight: 700,
                                                    color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                                    mb: 2,
                                                    fontFamily: 'Inter'
                                                }}>
                                                    {feature.title}
                                                </Typography>
                                                <Typography variant="body1" sx={{ 
                                                    color: theme === 'dark' ? '#A8DADC' : '#457B9D',
                                                    lineHeight: 1.6
                                                }}>
                                                    {feature.desc}
                                                </Typography>
                                            </Paper>
                                        </motion.div>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </motion.div>
                    
                    <motion.div
                        ref={destinationsRef}
                        initial={{ opacity: 0, y: 50 }}
                        animate={destinationsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <Box>
                            <Typography 
                                variant="h2" 
                                component="h2" 
                                sx={{ 
                                    mb: 3, 
                                    fontWeight: 800, 
                                    color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                                    textAlign: 'center',
                                    fontFamily: 'Inter'
                                }}
                            >
                                Popular Destinations in India
                            </Typography>
                            <Typography 
                                variant="h6" 
                                sx={{ 
                                    mb: 8, 
                                    textAlign: 'center',
                                    color: theme === 'dark' ? '#A8DADC' : '#457B9D',
                                    maxWidth: 600,
                                    mx: 'auto',
                                    fontWeight: 400
                                }}
                            >
                                Discover incredible places across India with just one click
                            </Typography>
                            
                            <Box sx={{ mb: 8, display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
                                {filters.map((filter, index) => (
                                    <motion.div
                                        key={filter.id}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={destinationsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Chip
                                            icon={filter.icon}
                                            label={filter.label}
                                            onClick={() => setSelectedFilter(filter.id)}
                                            variant={selectedFilter === filter.id ? 'filled' : 'outlined'}
                                            sx={{
                                                px: 2,
                                                py: 1,
                                                fontSize: '1rem',
                                                fontWeight: 600,
                                                borderRadius: '16px',
                                                color: selectedFilter === filter.id ? 'white' : '#E63946',
                                                backgroundColor: selectedFilter === filter.id ? '#E63946' : 'transparent',
                                                borderColor: '#E63946',
                                                borderWidth: '2px',
                                                '&:hover': {
                                                    backgroundColor: selectedFilter === filter.id ? '#D32F2F' : 'rgba(230, 57, 70, 0.1)',
                                                    borderColor: '#D32F2F'
                                                },
                                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                            }}
                                        />
                                    </motion.div>
                                ))}
                            </Box>
                            
                            <Grid container spacing={4} justifyContent="center">
                                {filteredDestinations.map((destination, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={destinationsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                                        >
                                            <DestinationCard 
                                                destination={destination} 
                                                index={index}
                                                onDestinationClick={handleDestinationClick}
                                            />
                                        </motion.div>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </motion.div>
                </Box>
            </Container>
            
            {/* Enhanced Footer */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <Box sx={{ 
                    background: theme === 'dark'
                        ? 'linear-gradient(to top, #0F1115 0%, #1a1a1a 50%, #0F1115 100%)'
                        : 'linear-gradient(to top, #f8f9fa 0%, #e9ecef 50%, #f8f9fa 100%)',
                    borderTop: '1px solid rgba(230, 57, 70, 0.3)',
                    py: 10,
                    px: 6,
                    mt: 8
                }}>
                    <Container maxWidth="lg">
                        <Grid container spacing={6}>
                            <Grid item xs={12} md={3}>
                                <Typography 
                                    variant="h5" 
                                    gutterBottom 
                                    sx={{ 
                                        fontWeight: 700,
                                        background: 'linear-gradient(45deg, #E63946, #F77F00)',
                                        backgroundClip: 'text',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        letterSpacing: '0.02em',
                                        mb: 2
                                    }}
                                >
                                    Yatri AI
                                </Typography>
                                <Typography 
                                    variant="body2" 
                                    sx={{ 
                                        color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                                        lineHeight: 1.6,
                                        letterSpacing: '0.01em'
                                    }}
                                >
                                    Your intelligent travel companion for exploring India
                                </Typography>
                            </Grid>
                            
                            <Grid item xs={12} md={3} sx={{ borderLeft: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)', pl: 3 }}>
                                <Typography 
                                    variant="h6" 
                                    gutterBottom 
                                    sx={{ 
                                        fontWeight: 600,
                                        color: theme === 'dark' ? '#f3f4f6' : '#374151',
                                        letterSpacing: '0.02em'
                                    }}
                                >
                                    Quick Links
                                </Typography>
                                {['About Us', 'Contact', 'Privacy Policy'].map((link) => (
                                    <Typography 
                                        key={link}
                                        variant="body2" 
                                        sx={{ 
                                            color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                                            mb: 1, 
                                            cursor: 'pointer',
                                            transition: 'color 0.3s ease',
                                            '&:hover': { 
                                                color: '#E63946'
                                            }
                                        }}
                                    >
                                        {link}
                                    </Typography>
                                ))}
                            </Grid>
                            
                            <Grid item xs={12} md={3} sx={{ borderLeft: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)', pl: 3 }}>
                                <Typography 
                                    variant="h6" 
                                    gutterBottom 
                                    sx={{ 
                                        fontWeight: 600,
                                        color: theme === 'dark' ? '#f3f4f6' : '#374151',
                                        letterSpacing: '0.02em'
                                    }}
                                >
                                    Services
                                </Typography>
                                {['Trip Planning', 'Hotel Booking', 'Travel Guide'].map((service) => (
                                    <Typography 
                                        key={service}
                                        variant="body2" 
                                        sx={{ 
                                            color: theme === 'dark' ? '#9ca3af' : '#6b7280',
                                            mb: 1, 
                                            cursor: 'pointer',
                                            transition: 'color 0.3s ease',
                                            '&:hover': { 
                                                color: '#E63946'
                                            }
                                        }}
                                    >
                                        {service}
                                    </Typography>
                                ))}
                            </Grid>
                            
                            <Grid item xs={12} md={3} sx={{ borderLeft: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)', pl: 3 }}>
                                <Typography 
                                    variant="h6" 
                                    gutterBottom 
                                    sx={{ 
                                        fontWeight: 600,
                                        color: theme === 'dark' ? '#f3f4f6' : '#374151',
                                        letterSpacing: '0.02em'
                                    }}
                                >
                                    Connect
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                                    {['📘', '🐦', '📷'].map((icon, index) => (
                                        <motion.div
                                            key={index}
                                            whileHover={{ scale: 1.2, rotate: 5 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: '50%',
                                                    background: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s ease',
                                                    '&:hover': {
                                                        background: 'rgba(230, 57, 70, 0.2)',
                                                        boxShadow: '0 0 20px rgba(230, 57, 70, 0.3)'
                                                    }
                                                }}
                                            >
                                                <Typography sx={{ fontSize: '1.2rem' }}>{icon}</Typography>
                                            </Box>
                                        </motion.div>
                                    ))}
                                </Box>
                            </Grid>
                        </Grid>
                    </Container>
                </Box>
                
                {/* Copyright Bar */}
                <Box sx={{
                    background: theme === 'dark' ? '#0a0a0a' : '#e5e7eb',
                    py: 3,
                    textAlign: 'center'
                }}>
                    <Typography 
                        variant="body2" 
                        sx={{ 
                            fontSize: '0.75rem',
                            color: theme === 'dark' ? '#6b7280' : '#9ca3af',
                            letterSpacing: '0.05em'
                        }}
                    >
                        © 2025 Yatri AI. All rights reserved.
                    </Typography>
                </Box>
            </motion.div>
        </Box>
    );
};

export default Welcome;