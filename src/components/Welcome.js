import React from 'react';
import { Box, Typography, Grid, Container, Paper, Fade, Slide } from '@mui/material';
import { LocationOn, Flight, Train, DirectionsCar } from '@mui/icons-material';
import TripInputForm from './TripInputForm';
import DestinationCard from './DestinationCard';
import Logo from './Logo';

const Welcome = ({ onTripSubmit, loading }) => {
    const popularDestinations = [
        {
            name: 'Goa',
            description: 'Beautiful beaches and vibrant nightlife',
            image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop'
        },
        {
            name: 'Jaipur',
            description: 'The Pink City with royal palaces',
            image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=300&fit=crop'
        },
        {
            name: 'Kerala',
            description: 'Gods Own Country with backwaters',
            image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop'
        },
        {
            name: 'Manali',
            description: 'Hill station with snow-capped mountains',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
        },
        {
            name: 'Mumbai',
            description: 'The city that never sleeps',
            image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=400&h=300&fit=crop'
        },
        {
            name: 'Delhi',
            description: 'Rich history and vibrant culture',
            image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&h=300&fit=crop'
        }
    ];

    const features = [
        { icon: <Flight />, title: 'Flights', desc: 'Best flight deals' },
        { icon: <Train />, title: 'Trains', desc: 'Comfortable journeys' },
        { icon: <DirectionsCar />, title: 'Cabs', desc: 'Door-to-door service' },
        { icon: <LocationOn />, title: 'Hotels', desc: 'Perfect stays' }
    ];

    return (
        <Box sx={{ 
            background: 'linear-gradient(135deg, #fff 0%, #ffebee 100%)',
            minHeight: '100vh'
        }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Fade in timeout={1000}>
                        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
                            <Logo size="xlarge" />
                        </Box>
                    </Fade>
                    
                    <Slide direction="up" in timeout={1200}>
                        <Typography variant="h5" color="text.secondary" sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}>
                            Your AI-powered travel companion for seamless journeys across India
                        </Typography>
                    </Slide>
                    
                    <Fade in timeout={1500}>
                        <Box>
                            <TripInputForm onSubmit={onTripSubmit} loading={loading} />
                        </Box>
                    </Fade>
                    
                    <Slide direction="up" in timeout={1800}>
                        <Box sx={{ mt: 8, mb: 6 }}>
                            <Typography variant="h4" component="h2" sx={{ mb: 4, fontWeight: 600, color: '#d32f2f' }}>
                                Why Choose Yatri AI?
                            </Typography>
                            <Grid container spacing={3} justifyContent="center">
                                {features.map((feature, index) => (
                                    <Grid item xs={6} md={3} key={index}>
                                        <Paper 
                                            elevation={2} 
                                            sx={{ 
                                                p: 3, 
                                                textAlign: 'center',
                                                '&:hover': { 
                                                    transform: 'translateY(-8px)',
                                                    boxShadow: '0 8px 25px rgba(211, 47, 47, 0.15)'
                                                },
                                                transition: 'all 0.3s ease'
                                            }}
                                        >
                                            <Box sx={{ color: '#d32f2f', mb: 1 }}>
                                                {React.cloneElement(feature.icon, { fontSize: 'large' })}
                                            </Box>
                                            <Typography variant="h6" gutterBottom>{feature.title}</Typography>
                                            <Typography variant="body2" color="text.secondary">{feature.desc}</Typography>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </Slide>
                    
                    <Fade in timeout={2000}>
                        <Box>
                            <Typography variant="h4" component="h2" sx={{ mt: 8, mb: 4, fontWeight: 600, color: '#d32f2f' }}>
                                Popular Destinations in India
                            </Typography>
                            
                            <Grid container spacing={3} justifyContent="center">
                                {popularDestinations.map((destination, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <DestinationCard destination={destination} index={index} />
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </Fade>
                </Box>
            </Container>
        </Box>
    );
};

export default Welcome;