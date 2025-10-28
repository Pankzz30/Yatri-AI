import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { sendMessage } from '../services/geminiApi';
import ChatWindow from './ChatWindow';
import MessageInput from './MessageInput';
import './Chat.css';

const Chat = () => {
    const [messages, setMessages] = useState([
        { content: "Welcome to Yatri AI! I can help you plan your next trip. Please tell me your starting location and destination.", isUser: false, isMarkdown: false }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [loading, setLoading] = useState(false);
    const [conversationState, setConversationState] = useState('awaiting_input');
    const chatWindowRef = useRef(null);
    const { user, logout } = useAuth();

    useEffect(() => {
        if (chatWindowRef.current) {
            chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
        }
    }, [messages]);

    const extractLocations = (message) => {
        const text = message.toLowerCase();
        const patterns = [
            /from\s+([^\s,]+(?:\s+[^\s,]+)*)\s+to\s+([^\s,]+(?:\s+[^\s,]+)*)/,
            /([^\s,]+(?:\s+[^\s,]+)*)\s+to\s+([^\s,]+(?:\s+[^\s,]+)*)/,
            /travel\s+from\s+([^\s,]+(?:\s+[^\s,]+)*)\s+to\s+([^\s,]+(?:\s+[^\s,]+)*)/
        ];
        
        for (const pattern of patterns) {
            const match = text.match(pattern);
            if (match) {
                return {
                    source: match[1].trim(),
                    destination: match[2].trim()
                };
            }
        }
        return null;
    };

    const createTripPlanningPrompt = (source, destination) => {
        return `You are an expert travel agent named Yatri AI. A user wants to plan a trip.

**User's Request:**
- **From:** ${source}
- **To:** ${destination}

Please generate a concise and practical travel itinerary based on this request. The itinerary should include:
1. **Suggested Travel Modes:** A brief list of the best ways to travel between the source and destination (e.g., flight, train, car).
2. **Top 3-5 Attractions:** A list of must-visit places at the destination.
3. **Local Cuisine Recommendations:** A few suggestions for local dishes or famous restaurants.
4. **A Sample 3-Day Itinerary:** A simple day-by-day plan.

Format the entire response using Markdown for clear readability. Use headings (\`##\`), bold text (\`**\`), and numbered or bulleted lists. Ensure the tone is helpful and encouraging.`;
    };

    const handleSendMessage = async () => {
        const message = inputValue.trim();
        if (!message || loading) return;

        const newUserMessage = { content: message, isUser: true, isMarkdown: false };
        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');
        setLoading(true);
        setConversationState('generating_itinerary');

        try {
            const locations = extractLocations(message);
            
            if (!locations) {
                const errorMessage = { 
                    content: "I couldn't identify your source and destination. Please try again with a format like 'I want to travel from Mumbai to Goa' or 'Delhi to Manali'.", 
                    isUser: false,
                    isMarkdown: false
                };
                setMessages(prev => [...prev, errorMessage]);
                setConversationState('awaiting_input');
                return;
            }

            const prompt = createTripPlanningPrompt(locations.source, locations.destination);
            const response = await sendMessage(prompt);
            const botMessage = { content: response, isUser: false, isMarkdown: true };
            setMessages(prev => [...prev, botMessage]);
            setConversationState('awaiting_input');
        } catch (error) {
            const errorMessage = { 
                content: error.message || 'Sorry, something went wrong while planning your trip. Please try again.', 
                isUser: false,
                isMarkdown: false
            };
            setMessages(prev => [...prev, errorMessage]);
            setConversationState('awaiting_input');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="header">
                <h1>Yatri AI</h1>
                <div className="user-info">
                    <span>{user?.name || user?.email}</span>
                    <button onClick={logout} className="logout-btn">Logout</button>
                </div>
            </div>
            
            <ChatWindow 
                messages={messages}
                loading={loading}
                conversationState={conversationState}
                chatWindowRef={chatWindowRef}
            />
            
            <MessageInput 
                inputValue={inputValue}
                setInputValue={setInputValue}
                onSendMessage={handleSendMessage}
                loading={loading}
            />
        </div>
    );
};

export default Chat;