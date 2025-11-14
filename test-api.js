// Test script to verify Gemini API key
const fetch = require('node-fetch');
require('dotenv').config();

const testGeminiAPI = async () => {
    const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
    console.log('Testing API Key:', apiKey);

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: 'Hello, can you help me plan a trip to India?'
                    }]
                }]
            })
        });

        console.log('Response Status:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Error Response:', errorText);
            return;
        }

        const data = await response.json();
        console.log('Success! API Response:', JSON.stringify(data, null, 2));
        
        if (data.candidates && data.candidates[0]) {
            console.log('AI Response:', data.candidates[0].content.parts[0].text);
        }
    } catch (error) {
        console.error('Test Error:', error.message);
    }
};

testGeminiAPI();