import React, { useState, useCallback } from 'react';
import { LoadScript } from '@react-google-maps/api';
import MapComponent from '../components/MapComponent';
import HotelListComponent from '../components/HotelListComponent';
import './HotelSearchPage.css';

const libraries = ['places'];

const HotelSearchPage = () => {
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchHotels = useCallback(async (map) => {
    if (!map || !window.google) return;

    setLoading(true);
    try {
      const request = {
        fields: ['displayName', 'location', 'rating', 'photos', 'websiteUri', 'formattedAddress'],
        includedTypes: ['lodging'],
        locationRestriction: new window.google.maps.Circle({
          center: map.getCenter(),
          radius: 50000
        })
      };

      const { places } = await window.google.maps.places.Place.searchNearby(request);
      
      const hotelsWithDetails = places.slice(0, 20).map((place, index) => ({
        id: place.id || index,
        name: place.displayName,
        rating: place.rating,
        vicinity: place.formattedAddress,
        photos: place.photos,
        location: place.location,
        websiteUri: place.websiteUri,
      }));
      
      setHotels(hotelsWithDetails);
    } catch (error) {
      console.error('Hotel search failed:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleHotelSelect = (hotel) => {
    setSelectedHotel(hotel);
  };

  const handleMarkerClick = (hotel) => {
    setSelectedHotel(hotel);
  };

  return (
    <div className="hotel-search-page">
      <LoadScript
        googleMapsApiKey={process.env.REACT_APP_GOOGLE_MAPS_API_KEY}
        libraries={libraries}
      >
        <div className="hotel-search-container">
          <div className="hotel-list-section">
            <h2>Hotels</h2>
            {loading && <div className="loading">Searching hotels...</div>}
            <HotelListComponent
              hotels={hotels}
              selectedHotel={selectedHotel}
              onHotelSelect={handleHotelSelect}
            />
          </div>
          <div className="map-section">
            <MapComponent
              hotels={hotels}
              selectedHotel={selectedHotel}
              onBoundsChanged={searchHotels}
              onMarkerClick={handleMarkerClick}
            />
          </div>
        </div>
      </LoadScript>
    </div>
  );
};

export default HotelSearchPage;