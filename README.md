# Gemini Chatbot React App

A modern React application featuring user authentication and integration with Google's Gemini AI API.

## Features

- **User Authentication**: Email/password login and Google Sign-In
- **AI Chat Interface**: Real-time chat with Gemini AI
- **Modern React Architecture**: Hooks, Context API, and functional components
- **Responsive Design**: Works on desktop and mobile devices
- **Secure API Key Management**: Environment variables for sensitive data

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   - Copy `.env` file and update with your API keys:
     - `REACT_APP_GEMINI_API_KEY`: Your Google Gemini API key
     - `REACT_APP_GOOGLE_CLIENT_ID`: Your Google OAuth client ID

3. **Start Development Server**
   ```bash
   npm start
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # React components
│   ├── Auth.js         # Authentication component
│   ├── Auth.css        # Auth styles
│   ├── Chat.js         # Chat interface
│   └── Chat.css        # Chat styles
├── contexts/           # React contexts
│   └── AuthContext.js  # Authentication state management
├── services/           # API services
│   └── geminiApi.js    # Gemini API integration
├── App.js              # Main app component
├── index.js            # React entry point
└── index.css           # Global styles
```

## Key Improvements from Vanilla JS

- **Component-based Architecture**: Modular, reusable components
- **State Management**: React Context API for global state
- **Modern Hooks**: useState, useEffect, useContext
- **Environment Variables**: Secure API key management
- **Error Handling**: Comprehensive error handling and user feedback
- **Loading States**: Better UX with loading indicators
- **Type Safety**: Structured data handling
- **Development Tools**: Hot reloading and React DevTools support

## Technologies Used

- React 18
- React Context API
- Google Gemini API
- Google Sign-In
- CSS3 with modern features
- Local Storage for user data

## Security Notes

- API keys are stored in environment variables
- Passwords are stored in localStorage (for demo purposes)
- In production, implement proper backend authentication
- Use HTTPS in production
- Consider implementing JWT tokens for session management