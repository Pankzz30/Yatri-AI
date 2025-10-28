import React, { useEffect, useRef } from 'react';
import HotelCard from './HotelCard';

const HotelListComponent = ({ hotels, selectedHotel, onHotelSelect }) => {
  const listRef = useRef(null);

  useEffect(() => {
    if (selectedHotel && listRef.current) {
      const selectedElement = listRef.current.querySelector(`[data-hotel-id="${selectedHotel.id}"]`);
      if (selectedElement) {
        selectedElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }
  }, [selectedHotel]);

  if (hotels.length === 0) {
    return (
      <div className="hotel-list-empty">
        <p>Move the map to search for hotels in the area</p>
      </div>
    );
  }

  return (
    <div className="hotel-list" ref={listRef}>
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