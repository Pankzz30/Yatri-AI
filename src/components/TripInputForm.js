import React, { useState } from 'react';
import './TripInputForm.css';

const TripInputForm = ({ onSubmit, loading }) => {
    const [source, setSource] = useState('');
    const [destination, setDestination] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (source.trim() && destination.trim()) {
            onSubmit(source.trim(), destination.trim());
        }
    };

    return (
        <div className="trip-input-form">
            <h2>Plan Your Perfect Trip</h2>
            <form onSubmit={handleSubmit}>
                <div className="input-row">
                    <div className="input-group">
                        <label>From</label>
                        <input
                            type="text"
                            value={source}
                            onChange={(e) => setSource(e.target.value)}
                            placeholder="Enter any city, country, or place"
                            disabled={loading}
                        />
                    </div>
                    <div className="input-group">
                        <label>To</label>
                        <input
                            type="text"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            placeholder="Enter any city, country, or place"
                            disabled={loading}
                        />
                    </div>
                </div>
                <button type="submit" disabled={loading || !source.trim() || !destination.trim()}>
                    {loading ? 'Planning Your Trip...' : 'Plan My Trip'}
                </button>
            </form>
        </div>
    );
};

export default TripInputForm;