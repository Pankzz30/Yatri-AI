import React, { useState, useRef, useEffect } from 'react';
import { Box } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';

const VideoBackground = ({ children, theme, videoSrc = '/videos/travel-background.mp4' }) => {
    const [videoLoaded, setVideoLoaded] = useState(false);
    const [videoError, setVideoError] = useState(false);
    const videoRef = useRef(null);
    const { scrollY } = useScroll();
    
    // Parallax and scroll effects
    const videoOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);
    const videoScale = useTransform(scrollY, [0, 300], [1, 1.1]);


    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            const handleLoadedData = () => setVideoLoaded(true);
            const handleError = () => setVideoError(true);
            
            video.addEventListener('loadeddata', handleLoadedData);
            video.addEventListener('error', handleError);
            
            return () => {
                video.removeEventListener('loadeddata', handleLoadedData);
                video.removeEventListener('error', handleError);
            };
        }
    }, []);

    return (
        <Box sx={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
            {/* Video Background */}
            {!videoError && (
                <motion.div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        opacity: videoLoaded ? videoOpacity : 0,
                        scale: videoScale,
                        zIndex: 0
                    }}
                >
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'opacity 1s ease-in-out'
                        }}
                        onLoadedData={() => setVideoLoaded(true)}
                        onError={() => setVideoError(true)}
                    >
                        <source src={videoSrc} type="video/mp4" />
                        {/* Fallback message */}
                        Your browser does not support the video tag.
                    </video>
                </motion.div>
            )}

            {/* Fallback Static Background */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: theme === 'dark'
                        ? 'linear-gradient(135deg, #0F1419 0%, #1D3557 50%, #457B9D 100%)'
                        : 'linear-gradient(135deg, #F1FAEE 0%, #A8DADC 50%, #457B9D 100%)',
                    zIndex: videoError || !videoLoaded ? 1 : -1,
                    transition: 'z-index 0.5s ease'
                }}
            />



            {/* Loading Indicator */}
            {!videoLoaded && !videoError && (
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: theme === 'dark'
                            ? 'linear-gradient(135deg, #0F1419 0%, #1D3557 50%, #457B9D 100%)'
                            : 'linear-gradient(135deg, #F1FAEE 0%, #A8DADC 50%, #457B9D 100%)',
                        zIndex: 1
                    }}
                >
                    <Box
                        sx={{
                            width: '60px',
                            height: '60px',
                            border: '4px solid rgba(230, 57, 70, 0.3)',
                            borderTop: '4px solid #E63946',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }}
                    />
                </Box>
            )}

            {/* Dark Gradient Overlay for Text Visibility */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: {
                        xs: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0.3) 100%)',
                        md: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.2) 100%)'
                    },
                    zIndex: 2
                }}
            />

            {/* Content Layer */}
            <Box sx={{ position: 'relative', zIndex: 3, minHeight: '100vh' }}>
                {children}
            </Box>
            
            {/* CSS Animations */}
            <style jsx>{`

                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </Box>
    );
};

export default VideoBackground;