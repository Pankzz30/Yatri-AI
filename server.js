const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Chat API endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { prompt } = req.body;
        console.log('Received prompt:', prompt);

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
        console.log('Using API key:', apiKey ? 'Present' : 'Missing');

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `You are Yatri AI, a helpful travel assistant for India. Provide helpful, accurate travel advice for Indian destinations, transportation, hotels, and activities. Keep responses concise and friendly. User question: ${prompt}`
                    }]
                }]
            })
        });

        console.log('Gemini API status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Gemini API Error:', errorText);
            throw new Error(`Gemini API Error: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        console.log('Gemini API Response:', JSON.stringify(data, null, 2));
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            const aiResponse = data.candidates[0].content.parts[0].text;
            res.json({ response: aiResponse });
        } else {
            console.error('Invalid response structure:', data);
            res.status(500).json({ error: 'Invalid API response structure' });
        }
    } catch (error) {
        console.error('Chat API Error:', error.message);
        res.status(500).json({ error: 'Failed to get AI response: ' + error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log('API Key present:', process.env.REACT_APP_GEMINI_API_KEY ? 'Yes' : 'No');
});