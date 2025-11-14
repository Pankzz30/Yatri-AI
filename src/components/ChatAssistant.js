import React, { useState, useRef, useEffect } from 'react';
import { 
    Box, 
    Fab, 
    Paper, 
    TextField, 
    IconButton, 
    Typography, 
    CircularProgress,
    Slide,
    Fade,
    Chip,
    Avatar
} from '@mui/material';
import { Chat, Close, Send, SmartToy, TravelExplore } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const ChatAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'bot', text: 'Hi! I\'m your Yatri AI assistant. Ask me anything about travel in India! 🌍' }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const messagesEndRef = useRef(null);
    const { theme } = useTheme();
    
    const quickSuggestions = [
        'Best time to visit Goa?',
        'Book a cab to Jaipur?',
        'Top attractions in Kerala?',
        'Weather in Mumbai?',
        'Flight prices to Delhi?'
    ];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessage = async (message = null) => {
        const messageToSend = message || inputMessage.trim();
        if (!messageToSend || isLoading) return;

        setInputMessage('');
        setShowSuggestions(false);
        setMessages(prev => [...prev, { type: 'user', text: messageToSend }]);
        setIsLoading(true);

        try {
            const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are Yatri AI, a helpful travel assistant for India. Provide helpful, accurate travel advice for Indian destinations, transportation, hotels, and activities. Keep responses concise and friendly. User question: ${messageToSend}`
                        }]
                    }]
                }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('API Error:', errorText);
                throw new Error(`API Error: ${response.status}`);
            }

            const data = await response.json();
            console.log('API Response:', data);
            
            if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                const aiResponse = data.candidates[0].content.parts[0].text;
                setMessages(prev => [...prev, { type: 'bot', text: aiResponse }]);
            } else {
                throw new Error('Invalid response structure');
            }
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, { 
                type: 'bot', 
                text: 'Sorry, I encountered an error. Please try again.' 
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {/* Enhanced Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 50 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{
                            position: 'fixed',
                            bottom: 100,
                            right: 24,
                            width: 380,
                            height: 550,
                            zIndex: 1001
                        }}
                    >
                        <Paper
                            sx={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                background: theme === 'dark' 
                                    ? 'rgba(29, 53, 87, 0.95)'
                                    : 'rgba(255, 255, 255, 0.95)',
                                backdropFilter: 'blur(20px)',
                                WebkitBackdropFilter: 'blur(20px)',
                                border: theme === 'dark' 
                                    ? '1px solid rgba(241, 250, 238, 0.1)'
                                    : '1px solid rgba(230, 57, 70, 0.1)',
                                borderRadius: '24px',
                                boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                                overflow: 'hidden'
                            }}
                        >
                            {/* Enhanced Header */}
                            <Box
                                sx={{
                                    background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                    color: 'white',
                                    p: 3,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Avatar sx={{ 
                                        background: 'rgba(255, 255, 255, 0.2)',
                                        backdropFilter: 'blur(10px)'
                                    }}>
                                        <SmartToy />
                                    </Avatar>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: 'Inter' }}>
                                            Yatri AI
                                        </Typography>
                                        <Typography variant="caption" sx={{ opacity: 0.9 }}>
                                            Your Travel Assistant
                                        </Typography>
                                    </Box>
                                </Box>
                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                    <IconButton
                                        size="small"
                                        onClick={() => setIsOpen(false)}
                                        sx={{ 
                                            color: 'white',
                                            background: 'rgba(255, 255, 255, 0.1)',
                                            '&:hover': {
                                                background: 'rgba(255, 255, 255, 0.2)'
                                            }
                                        }}
                                    >
                                        <Close />
                                    </IconButton>
                                </motion.div>
                            </Box>

                            {/* Messages */}
                            <Box
                                sx={{
                                    flex: 1,
                                    overflowY: 'auto',
                                    p: 3,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 2
                                }}
                            >
                                {/* Quick Suggestions */}
                                {showSuggestions && messages.length === 1 && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.3 }}
                                    >
                                        <Box sx={{ mb: 2 }}>
                                            <Typography variant="body2" sx={{ 
                                                mb: 1, 
                                                color: theme === 'dark' ? '#A8DADC' : '#457B9D',
                                                fontWeight: 500
                                            }}>
                                                Quick questions:
                                            </Typography>
                                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                                {quickSuggestions.map((suggestion, index) => (
                                                    <motion.div
                                                        key={index}
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                                        whileHover={{ scale: 1.02 }}
                                                        whileTap={{ scale: 0.98 }}
                                                    >
                                                        <Chip
                                                            label={suggestion}
                                                            onClick={() => sendMessage(suggestion)}
                                                            sx={{
                                                                justifyContent: 'flex-start',
                                                                borderRadius: '12px',
                                                                background: theme === 'dark' 
                                                                    ? 'rgba(241, 250, 238, 0.1)'
                                                                    : 'rgba(230, 57, 70, 0.1)',
                                                                color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                                                border: theme === 'dark' 
                                                                    ? '1px solid rgba(241, 250, 238, 0.2)'
                                                                    : '1px solid rgba(230, 57, 70, 0.2)',
                                                                '&:hover': {
                                                                    background: theme === 'dark' 
                                                                        ? 'rgba(241, 250, 238, 0.2)'
                                                                        : 'rgba(230, 57, 70, 0.2)'
                                                                },
                                                                cursor: 'pointer',
                                                                width: '100%'
                                                            }}
                                                        />
                                                    </motion.div>
                                                ))}
                                            </Box>
                                        </Box>
                                    </motion.div>
                                )}
                                {messages.map((message, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        style={{
                                            alignSelf: message.type === 'user' ? 'flex-end' : 'flex-start',
                                            maxWidth: '85%'
                                        }}
                                    >
                                        <Paper
                                            sx={{
                                                p: 2.5,
                                                background: message.type === 'user' 
                                                    ? 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)'
                                                    : theme === 'dark' 
                                                        ? 'rgba(69, 123, 157, 0.2)'
                                                        : 'rgba(241, 250, 238, 0.8)',
                                                color: message.type === 'user' 
                                                    ? 'white' 
                                                    : theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                                borderRadius: message.type === 'user' 
                                                    ? '20px 20px 4px 20px'
                                                    : '20px 20px 20px 4px',
                                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                                backdropFilter: 'blur(10px)',
                                                border: message.type === 'bot' 
                                                    ? (theme === 'dark' 
                                                        ? '1px solid rgba(241, 250, 238, 0.1)'
                                                        : '1px solid rgba(230, 57, 70, 0.1)')
                                                    : 'none'
                                            }}
                                        >
                                            <Typography variant="body1" sx={{ 
                                                lineHeight: 1.6,
                                                fontWeight: message.type === 'user' ? 500 : 400
                                            }}>
                                                {message.text}
                                            </Typography>
                                        </Paper>
                                    </motion.div>
                                ))}
                                {isLoading && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        style={{ alignSelf: 'flex-start' }}
                                    >
                                        <Paper
                                            sx={{
                                                p: 2.5,
                                                background: theme === 'dark' 
                                                    ? 'rgba(69, 123, 157, 0.2)'
                                                    : 'rgba(241, 250, 238, 0.8)',
                                                borderRadius: '20px 20px 20px 4px',
                                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                                backdropFilter: 'blur(10px)',
                                                border: theme === 'dark' 
                                                    ? '1px solid rgba(241, 250, 238, 0.1)'
                                                    : '1px solid rgba(230, 57, 70, 0.1)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 2
                                            }}
                                        >
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            >
                                                <TravelExplore sx={{ color: '#E63946' }} />
                                            </motion.div>
                                            <Typography variant="body2" sx={{ 
                                                color: theme === 'dark' ? '#A8DADC' : '#457B9D'
                                            }}>
                                                Thinking...
                                            </Typography>
                                        </Paper>
                                    </motion.div>
                                )}
                                <div ref={messagesEndRef} />
                            </Box>

                            {/* Enhanced Input */}
                            <Box
                                sx={{
                                    p: 3,
                                    borderTop: theme === 'dark' 
                                        ? '1px solid rgba(241, 250, 238, 0.1)'
                                        : '1px solid rgba(230, 57, 70, 0.1)',
                                    display: 'flex',
                                    gap: 2
                                }}
                            >
                                <TextField
                                    fullWidth
                                    multiline
                                    maxRows={3}
                                    placeholder="Ask me about travel in India... 🌍"
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    disabled={isLoading}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            backgroundColor: theme === 'dark' 
                                                ? 'rgba(29, 53, 87, 0.3)'
                                                : 'rgba(255, 255, 255, 0.8)',
                                            color: theme === 'dark' ? '#F1FAEE' : '#1D3557',
                                            borderRadius: '16px',
                                            backdropFilter: 'blur(10px)',
                                            '& fieldset': {
                                                borderColor: theme === 'dark' 
                                                    ? 'rgba(241, 250, 238, 0.2)'
                                                    : 'rgba(230, 57, 70, 0.2)',
                                                borderRadius: '16px'
                                            },
                                            '&:hover fieldset': {
                                                borderColor: '#E63946'
                                            },
                                            '&.Mui-focused fieldset': {
                                                borderColor: '#E63946',
                                                borderWidth: '2px'
                                            }
                                        }
                                    }}
                                />
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <IconButton
                                        onClick={() => sendMessage()}
                                        disabled={!inputMessage.trim() || isLoading}
                                        sx={{
                                            background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                                            color: 'white',
                                            width: 48,
                                            height: 48,
                                            '&:hover': {
                                                background: 'linear-gradient(135deg, #D32F2F 0%, #E63946 100%)',
                                                transform: 'scale(1.05)'
                                            },
                                            '&:disabled': {
                                                backgroundColor: theme === 'dark' ? '#555555' : '#cccccc',
                                                color: theme === 'dark' ? '#888888' : '#999999'
                                            },
                                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                        }}
                                    >
                                        <Send />
                                    </IconButton>
                                </motion.div>
                            </Box>
                        </Paper>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Enhanced Floating Button */}
            <motion.div
                style={{
                    position: 'fixed',
                    bottom: 24,
                    right: 24,
                    zIndex: 1000
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{ 
                    y: isOpen ? 0 : [0, -10, 0],
                }}
                transition={{
                    y: {
                        duration: 2,
                        repeat: isOpen ? 0 : Infinity,
                        ease: "easeInOut"
                    }
                }}
            >
                <Fab
                    onClick={() => setIsOpen(!isOpen)}
                    sx={{
                        width: 64,
                        height: 64,
                        background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
                        color: 'white',
                        boxShadow: '0 8px 32px rgba(230, 57, 70, 0.3)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #D32F2F 0%, #E63946 100%)',
                            boxShadow: '0 12px 40px rgba(230, 57, 70, 0.4)'
                        },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                >
                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {isOpen ? <Close sx={{ fontSize: 28 }} /> : <Chat sx={{ fontSize: 28 }} />}
                    </motion.div>
                </Fab>
            </motion.div>
        </>
    );
};

export default ChatAssistant;