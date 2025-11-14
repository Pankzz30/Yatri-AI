import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';

const FloatingIcons = ({ theme }) => {
    const icons = [
        { emoji: '✈️', delay: 0, duration: 20, x: '10%', y: '20%' },
        { emoji: '🏖️', delay: 5, duration: 25, x: '80%', y: '30%' },
        { emoji: '🏔️', delay: 10, duration: 22, x: '20%', y: '70%' },
        { emoji: '🗺️', delay: 15, duration: 18, x: '70%', y: '60%' },
        { emoji: '🌴', delay: 8, duration: 24, x: '90%', y: '80%' },
        { emoji: '🏛️', delay: 12, duration: 26, x: '15%', y: '40%' },
        { emoji: '🚂', delay: 3, duration: 21, x: '85%', y: '15%' },
        { emoji: '🏨', delay: 18, duration: 19, x: '40%', y: '85%' }
    ];

    const floatingVariants = {
        animate: (custom) => ({
            y: [0, -30, 0],
            x: [0, 15, -10, 0],
            rotate: [0, 5, -5, 0],
            opacity: [0.3, 0.8, 0.5, 0.3],
            transition: {
                duration: custom.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: custom.delay
            }
        })
    };

    return (
        <Box
            sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 2,
                overflow: 'hidden'
            }}
        >
            {icons.map((icon, index) => (
                <motion.div
                    key={index}
                    custom={icon}
                    variants={floatingVariants}
                    animate="animate"
                    style={{
                        position: 'absolute',
                        left: icon.x,
                        top: icon.y,
                        fontSize: '2rem',
                        filter: theme === 'dark' 
                            ? 'drop-shadow(0 0 10px rgba(241, 250, 238, 0.3))'
                            : 'drop-shadow(0 0 10px rgba(29, 53, 87, 0.3))',
                        userSelect: 'none'
                    }}
                >
                    {icon.emoji}
                </motion.div>
            ))}
        </Box>
    );
};

export default FloatingIcons;