import React, { useState, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, AppBar, Toolbar, Button, Box, Avatar, Menu, MenuItem, IconButton } from '@mui/material';
import { AccountCircle, Settings, ExitToApp, Luggage } from '@mui/icons-material';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Auth from './components/Auth';
import Welcome from './components/Welcome';
import DashboardLayout from './components/DashboardLayout';
import MyTripsPage from './pages/MyTripsPage';
import HotelSearchPage from './pages/HotelSearchPage';
import Logo from './components/Logo';
import ChatAssistant from './components/ChatAssistant';
import { generateTripPlan } from './services/geminiApi';

const AppContent = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [currentView, setCurrentView] = useState('welcome');
    const [itinerary, setItinerary] = useState(null);
    const [loading, setLoading] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    
    const { scrollY } = useScroll();
    const navbarOpacity = useTransform(scrollY, [0, 100], [0.9, 0.95]);
    const navbarBlur = useTransform(scrollY, [0, 100], [10, 20]);

    // Handle browser back/forward navigation and scroll
    useEffect(() => {
        const handlePopState = () => {
            setCurrentView('welcome');
        };
        
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('popstate', handlePopState);
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('popstate', handlePopState);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
    
    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };
    
    const handleProfileMenuClose = () => {
        setAnchorEl(null);
    };
    
    const handleLogout = () => {
        logout();
        handleProfileMenuClose();
    };

    const muiTheme = createTheme({
        palette: {
            mode: theme,
            primary: { 
                main: '#E63946',
                light: '#F77F00',
                dark: '#D32F2F'
            },
            secondary: {
                main: '#457B9D'
            },
            background: {
                default: theme === 'dark' ? '#0F1419' : '#F1FAEE',
                paper: theme === 'dark' ? '#1D3557' : '#FFFFFF'
            },
            text: {
                primary: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                secondary: theme === 'dark' ? '#A8DADC' : '#457B9D'
            }
        },
        typography: {
            fontFamily: '"Inter", "Poppins", "Roboto", sans-serif'
        }
    });

    const handleTripSubmit = async (source, destination) => {
        setLoading(true);
        try {
            const tripData = await generateTripPlan(source, destination);
            setItinerary(tripData);
            setCurrentView('dashboard');
            
            // Update URL to reflect the trip planning state
            const url = new URL(window.location);
            url.searchParams.set('view', 'dashboard');
            window.history.pushState({}, '', url);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveTrip = () => {
        if (user && itinerary) {
            const savedTrips = JSON.parse(localStorage.getItem(`saved_trips_${user.email}`) || '[]');
            savedTrips.push({ ...itinerary, savedAt: new Date().toISOString() });
            localStorage.setItem(`saved_trips_${user.email}`, JSON.stringify(savedTrips));
            alert('Trip saved successfully!');
        }
    };

    if (!user) {
        return <Auth />;
    }

    const renderContent = () => {
        switch (currentView) {
            case 'welcome':
                return <Welcome onTripSubmit={handleTripSubmit} loading={loading} />;
            case 'dashboard':
                return (
                    <DashboardLayout 
                        itinerary={itinerary}
                        onBack={() => setCurrentView('welcome')}
                        onSaveTrip={handleSaveTrip}
                    />
                );
            case 'mytrips':
                return (
                    <MyTripsPage 
                        onBack={() => setCurrentView('welcome')}
                        onViewTrip={(trip) => {
                            setItinerary(trip);
                            setCurrentView('dashboard');
                        }}
                    />
                );
            case 'hotels':
                return <HotelSearchPage />;
            default:
                return <Welcome onTripSubmit={handleTripSubmit} loading={loading} />;
        }
    };

    return (
        <MuiThemeProvider theme={muiTheme}>
            <CssBaseline />
            <motion.div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1100,
                    opacity: navbarOpacity,
                }}
            >
                <AppBar 
                    position="static" 
                    elevation={0}
                    sx={{ 
                        background: scrolled 
                            ? (theme === 'dark' 
                                ? 'rgba(15, 20, 25, 0.8)'
                                : 'rgba(241, 250, 238, 0.8)')
                            : (theme === 'dark'
                                ? 'rgba(29, 53, 87, 0.9)'
                                : 'rgba(255, 255, 255, 0.9)'),
                        backdropFilter: `blur(${scrolled ? '20px' : '10px'})`,
                        WebkitBackdropFilter: `blur(${scrolled ? '20px' : '10px'})`,
                        borderBottom: scrolled 
                            ? (theme === 'dark' 
                                ? '1px solid rgba(241, 250, 238, 0.1)'
                                : '1px solid rgba(230, 57, 70, 0.1)')
                            : 'none',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                >
                    <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{ cursor: 'pointer' }}
                            onClick={() => setCurrentView('welcome')}
                        >
                            <Box sx={{ flexGrow: 1 }}>
                                <Logo size="medium" headerMode={false} />
                            </Box>
                        </motion.div>
                        
                        <Box sx={{ flexGrow: 1 }} />
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button 
                                    color="inherit" 
                                    onClick={() => setCurrentView('mytrips')}
                                    startIcon={<Luggage />}
                                    sx={{ 
                                        textTransform: 'none', 
                                        fontWeight: 600,
                                        color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                        borderRadius: '12px',
                                        px: 2,
                                        '&:hover': {
                                            backgroundColor: theme === 'dark' 
                                                ? 'rgba(241, 250, 238, 0.1)'
                                                : 'rgba(230, 57, 70, 0.1)'
                                        }
                                    }}
                                >
                                    My Trips
                                </Button>
                            </motion.div>
                            
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button 
                                    color="inherit" 
                                    onClick={() => setCurrentView('hotels')}
                                    sx={{ 
                                        textTransform: 'none', 
                                        fontWeight: 600,
                                        color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                        borderRadius: '12px',
                                        px: 2,
                                        '&:hover': {
                                            backgroundColor: theme === 'dark' 
                                                ? 'rgba(241, 250, 238, 0.1)'
                                                : 'rgba(230, 57, 70, 0.1)'
                                        }
                                    }}
                                >
                                    Hotels
                                </Button>
                            </motion.div>
                            
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <IconButton
                                    onClick={handleProfileMenuOpen}
                                    sx={{ 
                                        ml: 1,
                                        border: theme === 'dark' 
                                            ? '2px solid rgba(241, 250, 238, 0.2)'
                                            : '2px solid rgba(230, 57, 70, 0.2)'
                                    }}
                                >
                                    <Avatar 
                                        sx={{ 
                                            width: 36, 
                                            height: 36,
                                            background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                            fontSize: '1rem',
                                            fontWeight: 600
                                        }}
                                    >
                                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                                    </Avatar>
                                </IconButton>
                            </motion.div>
                        </Box>
                    </Toolbar>
                </AppBar>
            </motion.div>
            
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleProfileMenuClose}
                PaperProps={{
                    sx: {
                        mt: 1,
                        borderRadius: '16px',
                        background: theme === 'dark' 
                            ? 'rgba(29, 53, 87, 0.9)'
                            : 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(20px)',
                        border: theme === 'dark' 
                            ? '1px solid rgba(241, 250, 238, 0.1)'
                            : '1px solid rgba(230, 57, 70, 0.1)',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                    }
                }}
            >
                <MenuItem onClick={() => { setCurrentView('mytrips'); handleProfileMenuClose(); }}>
                    <Luggage sx={{ mr: 2, color: '#E63946' }} />
                    My Trips
                </MenuItem>
                <MenuItem onClick={handleProfileMenuClose}>
                    <Settings sx={{ mr: 2, color: '#E63946' }} />
                    Settings
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                    <ExitToApp sx={{ mr: 2, color: '#E63946' }} />
                    Logout
                </MenuItem>
            </Menu>
            <Box sx={{ minHeight: '100vh', pt: '80px' }}>
                {renderContent()}
                <ChatAssistant />
            </Box>
        </MuiThemeProvider>
    );
};

const App = () => {
    return (
        <ThemeProvider>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </ThemeProvider>
    );
};

export default App;