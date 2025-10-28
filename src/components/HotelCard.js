import React from 'react';

const HotelCard = ({ hotel, isSelected, onSelect }) => {
  const getPhotoUrl = (photos) => {
    if (photos && photos.length > 0) {
      return photos[0].getUrl({ maxWidth: 300, maxHeight: 200 });
    }
    return 'https://via.placeholder.com/300x200?text=No+Image';
  };

  const getPriceLevel = (level) => {
    if (!level) return '';
    return '₹'.repeat(level);
  };

  return (
    <div
      className={`hotel-card ${isSelected ? 'selected' : ''}`}
      data-hotel-id={hotel.id}
      onClick={onSelect}
      onMouseEnter={onSelect}
    >
      <div className="hotel-image">
        <img
          src={getPhotoUrl(hotel.photos)}
          alt={hotel.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
          }}
        />
      </div>
      <div className="hotel-details">
        <h3 className="hotel-name">{hotel.name}</h3>
        <div className="hotel-info">
          {hotel.rating && (
            <div className="hotel-rating">
              <span className="stars">⭐</span>
              <span className="rating-value">{hotel.rating}/5</span>
            </div>
          )}
          {hotel.priceLevel && (
            <div className="hotel-price">
              {getPriceLevel(hotel.priceLevel)}
            </div>
          )}
        </div>
        {hotel.vicinity && (
          <p className="hotel-location">{hotel.vicinity}</p>
        )}
        {hotel.types && (
          <div className="hotel-types">
            {hotel.types.slice(0, 2).map((type, index) => (
              <span key={index} className="hotel-type">
                {type.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HotelCard;