import React from 'react';
import './TrainSuggestions.css';

const TrainSuggestions = ({ trains }) => {
    if (!trains || trains.length === 0) return null;

    return (
        <div className="train-suggestions">
            <h2>🚂 Train Options</h2>
            <div className="train-cards">
                {trains.map((train, index) => (
                    <div key={index} className="train-card">
                        <div className="train-header">
                            <h3>{train.train_name}</h3>
                            <span className="train-number">#{train.train_number}</span>
                        </div>
                        <div className="train-route">
                            <div className="station">
                                <div className="station-name">{train.departure_station}</div>
                                <div className="time">{train.departure_time}</div>
                            </div>
                            <div className="route-line">
                                <div className="duration">{train.duration}</div>
                            </div>
                            <div className="station">
                                <div className="station-name">{train.arrival_station}</div>
                                <div className="time">{train.arrival_time}</div>
                            </div>
                        </div>
                        <div className="train-classes">
                            {train.classes?.map((cls, idx) => (
                                <span key={idx} className="class-badge">{cls}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrainSuggestions;