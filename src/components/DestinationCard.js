import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box, Fade } from '@mui/material';
import { LocationOn } from '@mui/icons-material';

const DestinationCard = ({ destination, index }) => {
    return (
        <Fade in timeout={1000 + (index * 200)}>
            <Card sx={{ 
                height: '100%', 
                cursor: 'pointer',
                borderRadius: 3,
                overflow: 'hidden',
                '&:hover': { 
                    transform: 'translateY(-12px) scale(1.02)',
                    boxShadow: '0 12px 30px rgba(211, 47, 47, 0.2)'
                }, 
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative'
            }}>
                <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                    <CardMedia
                        component="img"
                        height="220"
                        image={destination.image}
                        alt={destination.name}
                        sx={{
                            transition: 'transform 0.4s ease',
                            '&:hover': {
                                transform: 'scale(1.1)'
                            }
                        }}
                    />
                    <Box sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)'
                    }} />
                    <Box sx={{
                        position: 'absolute',
                        bottom: 16,
                        left: 16,
                        color: 'white'
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <LocationOn sx={{ fontSize: 20, mr: 0.5 }} />
                            <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                                {destination.name}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                <CardContent sx={{ p: 2.5 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        {destination.description}
                    </Typography>
                </CardContent>
            </Card>
        </Fade>
    );
};

export default DestinationCard;