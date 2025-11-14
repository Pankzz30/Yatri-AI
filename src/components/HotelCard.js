import React from 'react';

const HotelCard = ({ hotel, isSelected, onSelect }) => {
  const getHotelIcon = (tourismType) => {
    switch (tourismType) {
      case 'hotel': return '🏨';
      case 'guest_house': return '🏠';
      case 'hostel': return '🏠';
      default: return '🏨';
    }
  };

  const getStarRating = (rating) => {
    if (!rating) return null;
    return '⭐'.repeat(Math.floor(rating));
  };

  return (
    <div
      className={`hotel-card ${isSelected ? 'selected' : ''}`}
      data-hotel-id={hotel.id}
      onClick={onSelect}
      onMouseEnter={onSelect}
    >
      <div className="hotel-image" style={{
        background: 'linear-gradient(135deg, #E63946 0%, #F77F00 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '48px'
      }}>
        {getHotelIcon(hotel.tourism_type)}
      </div>
      <div className="hotel-details">
        <h3 className="hotel-name">{hotel.name}</h3>
        <div className="hotel-info">
          {hotel.rating && (
            <div className="hotel-rating">
              <span className="stars">{getStarRating(hotel.rating)}</span>
              <span className="rating-value">{hotel.rating} stars</span>
            </div>
          )}
          {hotel.tourism_type && (
            <div className="hotel-type" style={{
              background: '#E63946',
              color: 'white',
              padding: '2px 8px',
              borderRadius: '12px',
              fontSize: '12px',
              textTransform: 'capitalize'
            }}>
              {hotel.tourism_type.replace('_', ' ')}
            </div>
          )}
        </div>
        {hotel.vicinity && (
          <p className="hotel-location">{hotel.vicinity}</p>
        )}
        {hotel.amenities && (
          <div className="hotel-amenities" style={{ marginTop: '8px', fontSize: '12px' }}>
            {hotel.amenities.wifi && <span style={{ marginRight: '8px', color: '#10b981' }}>📶 WiFi</span>}
            {hotel.amenities.parking && <span style={{ marginRight: '8px', color: '#3b82f6' }}>🅿️ Parking</span>}
            {hotel.amenities.restaurant && <span style={{ color: '#f59e0b' }}>🍽️ Restaurant</span>}
          </div>
        )}
        {hotel.phone && (
          <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
            📞 {hotel.phone}
          </p>
        )}
      </div>
    </div>
  );
};

export default HotelCard;