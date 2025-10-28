import React from 'react';
import { Box, Typography, Grid, Card, CardContent } from '@mui/material';
import { WbSunny, Cloud, Grain } from '@mui/icons-material';
import AttractionCard from './AttractionCard';
import './ItineraryDisplay.css';

const ItineraryDisplay = ({ itinerary }) => {
    if (!itinerary) return null;

    return (
        <div className="itinerary-display">
            <div className="trip-header">
                <h1>{itinerary.trip_details?.source || itinerary.source} → {itinerary.trip_details?.destination || itinerary.destination}</h1>
                <p className="trip-summary">{itinerary.trip_details?.summary || itinerary.summary}</p>
            </div>

            {itinerary.destination_weather && (
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        🌤️ Destination Weather
                    </Typography>
                    <Grid container spacing={2}>
                        {itinerary.destination_weather.map((weather, index) => (
                            <Grid item xs={12} sm={6} md={2.4} key={index}>
                                <Card>
                                    <CardContent sx={{ textAlign: 'center' }}>
                                        <Typography variant="h6">{weather.day}</Typography>
                                        <Typography variant="h4" color="primary">{weather.temp_celsius}°C</Typography>
                                        <Typography variant="body2" color="text.secondary">{weather.condition}</Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}

            <div className="attractions-section">
                <h2>🏛️ Top Attractions</h2>
                <div className="attractions-grid">
                    {itinerary.attractions?.map((attraction, index) => (
                        <AttractionCard key={index} attraction={attraction} />
                    ))}
                </div>
            </div>

            {itinerary.famous_food && (
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        🍽️ Famous Local Food
                    </Typography>
                    <Grid container spacing={2}>
                        {itinerary.famous_food.map((food, index) => (
                            <Grid item xs={12} sm={6} md={4} key={index}>
                                <Card>
                                    <CardContent>
                                        <Typography variant="h6" gutterBottom>{food.name}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                            {food.description}
                                        </Typography>
                                        <Typography variant="caption" color="primary" sx={{ mb: 1, display: 'block' }}>
                                            {food.type}
                                        </Typography>
                                        {food.must_try_places && (
                                            <Box>
                                                <Typography variant="subtitle2" gutterBottom>Must Try At:</Typography>
                                                {food.must_try_places.map((place, idx) => (
                                                    <Typography key={idx} variant="body2" color="text.secondary">
                                                        • {place}
                                                    </Typography>
                                                ))}
                                            </Box>
                                        )}
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}

            <div className="itinerary-section">
                <h2>📅 Detailed Itinerary</h2>
                <div className="itinerary-days">
                    {itinerary.detailed_itinerary?.map((day, index) => (
                        <div key={index} className="day-card">
                            <h3>Day {day.day}: {day.title}</h3>
                            <ul>
                                {day.activities?.map((activity, idx) => (
                                    <li key={idx}>{activity}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ItineraryDisplay;