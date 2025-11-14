import React, { useState } from 'react';
import { Card, CardMedia, CardContent, Typography, Box, Fade, Chip } from '@mui/material';
import { LocationOn, WbSunny, Schedule, CurrencyRupee } from '@mui/icons-material';
import { motion } from 'framer-motion';
import LazyLoad from 'react-lazyload';
import { useTheme } from '../contexts/ThemeContext';

const DestinationCard = ({ destination, index, onDestinationClick }) => {
    const { theme } = useTheme();
    const [isHovered, setIsHovered] = useState(false);

    const handleCardClick = () => {
        if (onDestinationClick) {
            onDestinationClick(destination.name);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ 
                y: -12,
                rotateX: 5,
                rotateY: 5,
                transition: { duration: 0.3, ease: "easeOut" }
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            style={{ perspective: 1000 }}
        >
            <Card 
                onClick={handleCardClick}
                sx={{ 
                    height: '100%', 
                    cursor: 'pointer',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    background: theme === 'dark' 
                        ? 'rgba(29, 53, 87, 0.4)'
                        : 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    border: theme === 'dark' 
                        ? '1px solid rgba(241, 250, 238, 0.1)'
                        : '1px solid rgba(255, 255, 255, 0.5)',
                    boxShadow: theme === 'dark' 
                        ? '0 8px 32px rgba(0,0,0,0.3)'
                        : '0 8px 32px rgba(230, 57, 70, 0.1)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    '&:hover': {
                        boxShadow: theme === 'dark' 
                            ? '0 20px 60px rgba(230, 57, 70, 0.3)'
                            : '0 20px 60px rgba(230, 57, 70, 0.2)',
                        '& .destination-overlay': {
                            opacity: 1
                        },
                        '& .destination-image': {
                            transform: 'scale(1.1)'
                        },
                        '& .destination-overlay .click-text': {
                            transform: 'translateY(0px)'
                        }
                    },
                    '&:active': {
                        transform: 'scale(0.98)'
                    }
                }}>
                <Box sx={{ position: 'relative', overflow: 'hidden', height: '240px' }}>
                    <LazyLoad height={240} offset={100}>
                        <CardMedia
                            component="img"
                            height="240"
                            image={destination.image}
                            alt={destination.name}
                            className="destination-image"
                            sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                                filter: isHovered ? 'brightness(0.8)' : 'brightness(1)'
                            }}
                        />
                    </LazyLoad>
                    <Box sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 100%)'
                    }} />
                    <motion.div 
                        className="destination-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'linear-gradient(135deg, rgba(230, 57, 70, 0.8) 0%, rgba(247, 127, 0, 0.6) 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backdropFilter: 'blur(4px)'
                        }}
                    >
                        <Box sx={{ textAlign: 'center' }}>
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
                                transition={{ duration: 0.3, delay: 0.1 }}
                            >
                                <Typography 
                                    variant="h5" 
                                    sx={{ 
                                        color: 'white',
                                        fontWeight: 700,
                                        textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                                        mb: 1,
                                        fontFamily: 'Inter'
                                    }}
                                >
                                    ✈️ Plan Trip
                                </Typography>
                            </motion.div>
                            <motion.div
                                initial={{ y: 25, opacity: 0 }}
                                animate={{ y: isHovered ? 0 : 25, opacity: isHovered ? 1 : 0 }}
                                transition={{ duration: 0.3, delay: 0.2 }}
                            >
                                <Typography 
                                    variant="h6" 
                                    sx={{ 
                                        color: 'white',
                                        fontWeight: 600,
                                        textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                                        opacity: 0.95,
                                        fontFamily: 'Inter'
                                    }}
                                >
                                    Pune → {destination.name}
                                </Typography>
                            </motion.div>
                        </Box>
                    </motion.div>
                    <Box sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16
                    }}>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Chip 
                                icon={<WbSunny />}
                                label={destination.weather}
                                size="medium"
                                sx={{
                                    background: 'rgba(255, 255, 255, 0.95)',
                                    backdropFilter: 'blur(10px)',
                                    color: '#1D3557',
                                    fontWeight: 600,
                                    borderRadius: '12px',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                }}
                            />
                        </motion.div>
                    </Box>
                    <Box sx={{
                        position: 'absolute',
                        bottom: 12,
                        left: 12,
                        color: 'white'
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <LocationOn sx={{ fontSize: 18, mr: 0.5 }} />
                            <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                                {destination.name}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Typography 
                        variant="body1" 
                        sx={{ 
                            lineHeight: 1.6, 
                            mb: 3,
                            color: theme === 'dark' ? '#A8DADC' : '#457B9D',
                            fontWeight: 400
                        }}
                    >
                        {destination.description}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                        <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                            <Chip 
                                icon={<Schedule />}
                                label={destination.duration}
                                size="medium"
                                variant="outlined"
                                sx={{
                                    color: '#E63946',
                                    borderColor: '#E63946',
                                    borderWidth: '2px',
                                    borderRadius: '12px',
                                    fontWeight: 600,
                                    '& .MuiChip-icon': { color: '#E63946' },
                                    '&:hover': {
                                        backgroundColor: 'rgba(230, 57, 70, 0.1)'
                                    }
                                }}
                            />
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                            <Chip 
                                icon={<CurrencyRupee />}
                                label={destination.budget}
                                size="medium"
                                variant="outlined"
                                sx={{
                                    color: '#E63946',
                                    borderColor: '#E63946',
                                    borderWidth: '2px',
                                    borderRadius: '12px',
                                    fontWeight: 600,
                                    '& .MuiChip-icon': { color: '#E63946' },
                                    '&:hover': {
                                        backgroundColor: 'rgba(230, 57, 70, 0.1)'
                                    }
                                }}
                            />
                        </motion.div>
                    </Box>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default DestinationCard;