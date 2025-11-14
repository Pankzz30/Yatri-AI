import React, { useEffect, useRef } from 'react';
import HotelCard from './HotelCard';

const HotelListComponent = ({ hotels, selectedHotel, onHotelSelect }) => {
  const listRef = useRef(null);

  if (hotels.length === 0) {
    return (
      <div className="hotel-list-empty">
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏨</div>
          <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>No Hotels Found</h3>
          <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>Zoom in and move the map to search for hotels</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hotel-list" ref={listRef}>
      <div style={{ padding: '10px 20px', fontSize: '14px', color: '#666', borderBottom: '1px solid #eee' }}>
        Found {hotels.length} hotel{hotels.length !== 1 ? 's' : ''}
      </div>
      {hotels.map((hotel) => (
        <HotelCard
          key={hotel.id}
          hotel={hotel}
          isSelected={selectedHotel && selectedHotel.id === hotel.id}
          onSelect={() => onHotelSelect(hotel)}
        />
      ))}
    </div>
  );
};

export default HotelListComponent;