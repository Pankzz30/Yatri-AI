import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { generateTripPlan } from '../services/geminiApi';
import TripInputForm from '../components/TripInputForm';
import ItineraryDisplay from '../components/ItineraryDisplay';
import './PlannerPage.css';

const PlannerPage = () => {
    const [itinerary, setItinerary] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    const handleTripSubmit = async (source, destination) => {
        setLoading(true);
        setError('');
        setItinerary(null);

        try {
            const tripData = await generateTripPlan(source, destination);
            setItinerary(tripData);
        } catch (err) {
            setError(err.message || 'Failed to generate trip plan. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="planner-page">
            <div className="planner-header">
                <div className="header-content">
                    <h1>Yatri AI</h1>
                    <div className="header-controls">
                        <button onClick={toggleTheme} className="theme-toggle">
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                        <div className="user-info">
                            <span>{user?.name || user?.email}</span>
                            <button onClick={logout} className="logout-btn">Logout</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="planner-content">
                <TripInputForm onSubmit={handleTripSubmit} loading={loading} />
                
                {error && (
                    <div className="error-message">
                        <p>{error}</p>
                    </div>
                )}

                {itinerary && <ItineraryDisplay itinerary={itinerary} />}
            </div>
        </div>
    );
};

export default PlannerPage;