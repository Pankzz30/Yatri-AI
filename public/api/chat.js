// Mock API endpoint for development
// In production, this would be handled by your backend server

const GEMINI_API_KEY = 'AIzaSyC8sRfXtyYEe2sopSXx5YrlxFCQW1MvlJg';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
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

        if (!response.ok) {
            throw new Error(`Gemini API Error: ${response.status}`);
        }

        const data = await response.json();
        const aiResponse = data.candidates[0].content.parts[0].text;

        return res.status(200).json({ response: aiResponse });
    } catch (error) {
        console.error('Chat API Error:', error);
        return res.status(500).json({ error: 'Failed to get AI response' });
    }
}