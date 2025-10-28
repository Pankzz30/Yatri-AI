import React from 'react';
import { Box, Card, CardContent, Typography, Grid, Chip } from '@mui/material';
import { DirectionsCar } from '@mui/icons-material';

const CabDashboard = ({ cabs }) => {
    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <DirectionsCar /> Car/Cab Options
            </Typography>
            
            <Grid container spacing={3}>
                {cabs.map((cab, index) => (
                    <Grid item xs={12} md={6} key={index}>
                        <Card>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                    <Typography variant="h6">{cab.provider}</Typography>
                                    <Chip label={cab.estimated_fare} color="primary" />
                                </Box>
                                
                                <Typography variant="subtitle2" gutterBottom>
                                    Vehicle Type: {cab.type}
                                </Typography>
                                
                                <Typography variant="body2" color="text.secondary">
                                    {cab.notes}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default CabDashboard;