import React, { useState, useEffect } from 'react';
import { fetchImage } from '../services/pexelsApi';
import './AttractionCard.css';

const AttractionCard = ({ attraction }) => {
    const [imageUrl, setImageUrl] = useState(null);
    const [imageLoading, setImageLoading] = useState(true);

    useEffect(() => {
        const loadImage = async () => {
            if (attraction.image_search_query) {
                setImageLoading(true);
                const url = await fetchImage(attraction.image_search_query);
                setImageUrl(url);
                setImageLoading(false);
            }
        };
        loadImage();
    }, [attraction.image_search_query]);

    return (
        <div className="attraction-card">
            <div className="attraction-image">
                {imageLoading ? (
                    <div className="image-skeleton"></div>
                ) : imageUrl ? (
                    <img src={imageUrl} alt={attraction.name} />
                ) : (
                    <div className="image-placeholder">📍</div>
                )}
            </div>
            <div className="attraction-content">
                <h3>{attraction.name}</h3>
                <p>{attraction.description}</p>
            </div>
        </div>
    );
};

export default AttractionCard;