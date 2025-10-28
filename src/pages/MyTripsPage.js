import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, Container } from '@mui/material';
import { ArrowBack, Delete } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const MyTripsPage = ({ onBack, onViewTrip }) => {
    const [savedTrips, setSavedTrips] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            const trips = JSON.parse(localStorage.getItem(`saved_trips_${user.email}`) || '[]');
            setSavedTrips(trips);
        }
    }, [user]);

    const deleteTrip = (index) => {
        const updatedTrips = savedTrips.filter((_, i) => i !== index);
        setSavedTrips(updatedTrips);
        localStorage.setItem(`saved_trips_${user.email}`, JSON.stringify(updatedTrips));
    };

    return (
        <Container maxWidth="lg">
            <Box sx={{ py: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                    <Button startIcon={<ArrowBack />} onClick={onBack} sx={{ mr: 2 }}>
                        Back
                    </Button>
                    <Typography variant="h4" component="h1">
                        My Saved Trips
                    </Typography>
                </Box>

                {savedTrips.length === 0 ? (
                    <Typography variant="h6" color="text.secondary" textAlign="center">
                        No saved trips yet. Start planning your first trip!
                    </Typography>
                ) : (
                    <Grid container spacing={3}>
                        {savedTrips.map((trip, index) => (
                            <Grid item xs={12} md={6} key={index}>
                                <Card>
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom>
                                            {trip.trip_details.source} → {trip.trip_details.destination}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                            {trip.trip_details.summary}
                                        </Typography>
                                        <Box sx={{ display: 'flex', gap: 1 }}>
                                            <Button 
                                                variant="contained" 
                                                onClick={() => onViewTrip(trip)}
                                                size="small"
                                            >
                                                View Details
                                            </Button>
                                            <Button 
                                                variant="outlined" 
                                                color="error"
                                                startIcon={<Delete />}
                                                onClick={() => deleteTrip(index)}
                                                size="small"
                                            >
                                                Delete
                                            </Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Box>
        </Container>
    );
};

export default MyTripsPage;