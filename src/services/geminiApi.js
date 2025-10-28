const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export const sendMessage = async (message) => {
    try {
        const response = await fetch(`${API_URL}?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: message
                    }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error('Gemini API Error:', error);
        
        if (error.message.includes('401')) {
            throw new Error('Invalid API key. Please check your Gemini API key.');
        } else if (error.message.includes('403')) {
            throw new Error('API access forbidden. Please check your API key permissions.');
        } else if (error.message.includes('429')) {
            throw new Error('Rate limit exceeded. Please try again later.');
        } else {
            throw new Error('Failed to send message. Please check your internet connection and try again.');
        }
    }
};

export const generateTripPlan = async (source, destination) => {
    const prompt = `IMPORTANT: Return ONLY a valid JSON object. No explanations, no markdown, no additional text. Just the JSON.

You are a master travel logistics API. Your only function is to return a single, minified JSON object containing a complete travel plan. Based on your extensive knowledge of public travel data, simulate real-time search results for flights, trains, and cabs.

**User's Request:**
- **From:** ${source}
- **To:** ${destination}

**Required JSON Structure:**
{
  "trip_details": {
    "source": "${source}",
    "destination": "${destination}",
    "summary": "A brief, exciting summary of the destination."
  },
  "transport_suggestions": {
    "flights": [
      {
        "airline": "IndiGo",
        "flight_number": "6E 204",
        "departure_airport": "BOM - Chhatrapati Shivaji Maharaj Int'l",
        "departure_time": "08:30",
        "arrival_airport": "DEL - Indira Gandhi Int'l",
        "arrival_time": "10:35",
        "duration": "2h 5m",
        "price_estimate": "₹4,500"
      }
    ],
    "trains": [
      {
        "train_name": "Mumbai Rajdhani",
        "train_number": "12951",
        "departure_station": "Mumbai Central (MMCT)",
        "departure_time": "17:00",
        "arrival_station": "New Delhi (NDLS)",
        "arrival_time": "08:32",
        "duration": "15h 32m",
        "classes": ["1A", "2A", "3A"],
        "source_station_code": "MMCT",
        "destination_station_code": "NDLS"
      }
    ],
    "cabs": [
      {
        "provider": "Uber Go",
        "type": "Sedan",
        "estimated_fare": "₹2500 - ₹2800",
        "notes": "Best for city-to-city travel for up to 4 people."
      }
    ]
  },
  "destination_weather": [
    {"day": "Monday", "temp_celsius": 28, "condition": "Sunny"},
    {"day": "Tuesday", "temp_celsius": 29, "condition": "Partly Cloudy"},
    {"day": "Wednesday", "temp_celsius": 27, "condition": "Light Rain"},
    {"day": "Thursday", "temp_celsius": 26, "condition": "Cloudy"},
    {"day": "Friday", "temp_celsius": 30, "condition": "Sunny"}
  ],
  "detailed_itinerary": [
    {
      "day": 1,
      "title": "Day 1 Title",
      "activities": ["Activity 1", "Activity 2", "Activity 3"]
    }
  ],
  "attractions": [
    {
      "name": "Name of Attraction 1",
      "description": "A short, compelling description of this attraction.",
      "image_search_query": "Attraction 1, City, Country"
    }
  ],
  "famous_food": [
    {
      "name": "Local Dish Name",
      "description": "Brief description of the dish and why it's famous",
      "type": "Main Course/Snack/Dessert/Beverage",
      "must_try_places": ["Restaurant 1", "Street Food Area"]
    }
  ]
}`;

    try {
        const response = await sendMessage(prompt);
        
        // Extract JSON from response (remove any markdown formatting or extra text)
        let jsonText = response.trim();
        
        // Remove markdown code blocks if present
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\s*/, '').replace(/\s*```$/, '');
        } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.replace(/```\s*/, '').replace(/\s*```$/, '');
        }
        
        // Find JSON object boundaries
        const startIndex = jsonText.indexOf('{');
        const lastIndex = jsonText.lastIndexOf('}');
        
        if (startIndex !== -1 && lastIndex !== -1 && lastIndex > startIndex) {
            jsonText = jsonText.substring(startIndex, lastIndex + 1);
        }
        
        return JSON.parse(jsonText);
    } catch (error) {
        console.error('JSON Parse Error:', error);
        if (error instanceof SyntaxError) {
            throw new Error('Failed to parse travel plan. Please try again.');
        }
        throw error;
    }
};