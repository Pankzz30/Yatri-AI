import React from 'react';
import { Box, Card, CardContent, Typography, Grid, Chip, CardActionArea } from '@mui/material';
import { Train } from '@mui/icons-material';

const TrainDashboard = ({ trains, source, destination }) => {
    const handleTrainSelect = (train) => {
        const today = new Date().toISOString().split('T')[0];
        const sourceCode = encodeURIComponent(train.source_station_code);
        const destinationCode = encodeURIComponent(train.destination_station_code);
        const redRailUrl = `https://www.redbus.in/train-tickets/trains-between-stations?src=${sourceCode}&dst=${destinationCode}&doj=${today}`;
        window.open(redRailUrl, '_blank');
    };
    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Train /> Train Options
            </Typography>
            
            <Grid container spacing={3}>
                {trains.map((train, index) => (
                    <Grid item xs={12} key={index}>
                        <Card sx={{ cursor: 'pointer', '&:hover': { boxShadow: 4 } }}>
                            <CardActionArea onClick={() => handleTrainSelect(train)}>
                                <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                    <Typography variant="h6">{train.train_name}</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {train.train_number}
                                    </Typography>
                                </Box>
                                
                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={4}>
                                        <Typography variant="subtitle2">Departure</Typography>
                                        <Typography>{train.departure_station}</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {train.departure_time}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Typography variant="subtitle2">Arrival</Typography>
                                        <Typography>{train.arrival_station}</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {train.arrival_time}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={12} md={4}>
                                        <Typography variant="subtitle2">Duration</Typography>
                                        <Typography>{train.duration}</Typography>
                                    </Grid>
                                </Grid>
                                
                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="subtitle2" gutterBottom>Available Classes</Typography>
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        {train.classes?.map((cls, idx) => (
                                            <Chip key={idx} label={cls} size="small" />
                                        ))}
                                    </Box>
                                </Box>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default TrainDashboard;