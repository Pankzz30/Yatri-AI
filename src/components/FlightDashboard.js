import React from 'react';
import { Box, Card, CardContent, Typography, Grid, Chip } from '@mui/material';
import { Flight, Schedule, AttachMoney } from '@mui/icons-material';

const FlightDashboard = ({ flights }) => {
    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Flight /> Flight Options
            </Typography>
            
            <Grid container spacing={3}>
                {flights.map((flight, index) => (
                    <Grid item xs={12} key={index}>
                        <Card>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                    <Typography variant="h6">{flight.airline}</Typography>
                                    <Chip label={flight.price_estimate} color="primary" />
                                </Box>
                                
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    {flight.flight_number}
                                </Typography>
                                
                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={4}>
                                        <Typography variant="subtitle2">Departure</Typography>
                                        <Typography>{flight.departure_airport}</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {flight.departure_time}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Typography variant="subtitle2">Arrival</Typography>
                                        <Typography>{flight.arrival_airport}</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {flight.arrival_time}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Typography variant="subtitle2">Duration</Typography>
                                        <Typography>{flight.duration}</Typography>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default FlightDashboard;