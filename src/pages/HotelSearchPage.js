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
  const [lastSearchBounds, setLastSearchBounds] = useState(null);

  const searchHotels = useCallback(async (map) => {
    if (!map) return;

    setLoading(true);
    try {
      const bounds = map.getBounds();
      const ne = bounds.getNorthEast();
      const sw = bounds.getSouthWest();
      
      // Limit search area to prevent timeout
      const latDiff = ne.lat() - sw.lat();
      const lngDiff = ne.lng() - sw.lng();
      
      if (latDiff > 5 || lngDiff > 5) {
        console.log('Search area too large, zoom in for hotel results');
        // Don't clear existing hotels, just don't search
        setLoading(false);
        return;
      }
      
      // Check if we've moved significantly from last search
      const currentBounds = `${sw.lat().toFixed(3)},${sw.lng().toFixed(3)},${ne.lat().toFixed(3)},${ne.lng().toFixed(3)}`;
      if (lastSearchBounds === currentBounds) {
        setLoading(false);
        return;
      }
      
      // Clear existing hotels when searching new area
      setHotels([]);
      setLastSearchBounds(currentBounds);
      
      // Construct Overpass API query
      const overpassQuery = `[out:json][timeout:15];
(
  node["tourism"="hotel"](${sw.lat()},${sw.lng()},${ne.lat()},${ne.lng()});
  node["tourism"="guest_house"](${sw.lat()},${sw.lng()},${ne.lat()},${ne.lng()});
  node["tourism"="hostel"](${sw.lat()},${sw.lng()},${ne.lat()},${ne.lng()});
  way["tourism"="hotel"](${sw.lat()},${sw.lng()},${ne.lat()},${ne.lng()});
);
out center meta;`;

      console.log('Fetching hotels from OpenStreetMap...');
      
      const response = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain'
        },
        body: overpassQuery
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('OpenStreetMap response:', data);
      
      if (!data.elements || data.elements.length === 0) {
        console.log('No hotels found in this area');
        setHotels([]);
        return;
      }

      const hotelsWithDetails = data.elements
        .filter(element => element.lat && element.lon) // Ensure coordinates exist
        .map((hotel) => {
          const tags = hotel.tags || {};
          
          // Get coordinates (handle both nodes and ways)
          const lat = hotel.lat || (hotel.center && hotel.center.lat);
          const lon = hotel.lon || (hotel.center && hotel.center.lon);
          
          if (!lat || !lon) return null;
          
          return {
            id: hotel.id,
            name: tags.name || tags['name:en'] || 'Unnamed Hotel',
            rating: tags.stars ? parseInt(tags.stars) : null,
            vicinity: [
              tags['addr:housenumber'],
              tags['addr:street'],
              tags['addr:city'],
              tags['addr:postcode']
            ].filter(Boolean).join(', ') || 'Address not available',
            location: { lat, lng: lon },
            phone: tags.phone || tags['contact:phone'],
            website: tags.website || tags['contact:website'],
            tourism_type: tags.tourism,
            amenities: {
              wifi: tags.internet_access === 'wlan' || tags.wifi === 'yes',
              parking: tags.parking === 'yes' || tags['parking:fee'] === 'no',
              restaurant: tags.restaurant === 'yes' || tags.amenity === 'restaurant'
            },
            brand: tags.brand,
            operator: tags.operator
          };
        })
        .filter(Boolean) // Remove null entries
        .slice(0, 50); // Limit results
      
      console.log(`Found ${hotelsWithDetails.length} hotels`);
      setHotels(hotelsWithDetails);
    } catch (error) {
      console.error('Hotel search failed:', error);
      // Don't clear existing hotels on error, keep showing previous results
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
            {loading && (
              <div className="loading" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                fontSize: '14px',
                color: '#666'
              }}>
                <div style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid #f3f3f3',
                  borderTop: '2px solid #E63946',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginRight: '10px'
                }}></div>
                Loading hotels from OpenStreetMap...
              </div>
            )}
            {!loading && hotels.length === 0 && (
              <div style={{
                padding: '20px',
                textAlign: 'center',
                color: '#666',
                fontSize: '14px'
              }}>
                <p>No hotels found in this area.</p>
                <p style={{ fontSize: '12px', marginTop: '8px' }}>Try zooming in or moving to a different location.</p>
              </div>
            )}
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