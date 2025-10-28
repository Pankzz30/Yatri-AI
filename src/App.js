import React, { useState } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, AppBar, Toolbar, Button, Box, IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Auth from './components/Auth';
import Welcome from './components/Welcome';
import DashboardLayout from './components/DashboardLayout';
import MyTripsPage from './pages/MyTripsPage';
import HotelSearchPage from './pages/HotelSearchPage';
import Logo from './components/Logo';
import { generateTripPlan } from './services/geminiApi';

const AppContent = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [currentView, setCurrentView] = useState('welcome');
    const [itinerary, setItinerary] = useState(null);
    const [loading, setLoading] = useState(false);

    const muiTheme = createTheme({
        palette: {
            mode: theme,
            primary: { 
                main: '#d32f2f',
                light: '#f44336',
                dark: '#b71c1c'
            },
            secondary: {
                main: '#ffffff'
            },
            background: {
                default: theme === 'dark' ? '#121212' : '#ffffff',
                paper: theme === 'dark' ? '#1e1e1e' : '#ffffff'
            }
        },
        typography: {
            fontFamily: '"Poppins", "Roboto", sans-serif'
        }
    });

    const handleTripSubmit = async (source, destination) => {
        setLoading(true);
        try {
            const tripData = await generateTripPlan(source, destination);
            setItinerary(tripData);
            setCurrentView('dashboard');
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
            <AppBar position="static" sx={{ background: 'linear-gradient(45deg, #d32f2f, #f44336)' }}>
                <Toolbar>
                    <Box sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => setCurrentView('welcome')}>
                        <Logo size="medium" headerMode={true} />
                    </Box>
                    <IconButton color="inherit" onClick={toggleTheme}>
                        {theme === 'dark' ? <Brightness7 /> : <Brightness4 />}
                    </IconButton>
                    <Button color="inherit" onClick={() => setCurrentView('mytrips')}>My Trips</Button>
                    <Button color="inherit" onClick={() => setCurrentView('hotels')}>Hotels</Button>
                    <Button color="inherit" onClick={logout}>Logout</Button>
                </Toolbar>
            </AppBar>
            <Box sx={{ minHeight: 'calc(100vh - 64px)' }}>
                {renderContent()}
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