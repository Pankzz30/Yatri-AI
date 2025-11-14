import React, { useState, useCallback, useEffect } from 'react';
import { GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

const center = {
  lat: 21.1458, // Nagpur, India
  lng: 79.0882,
};

const mapOptions = {
  zoom: 6,
  center: center,
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
};

const MapComponent = ({ hotels, selectedHotel, onBoundsChanged, onMarkerClick }) => {
  const [map, setMap] = useState(null);
  const [infoWindow, setInfoWindow] = useState(null);
  const [markerClusterer, setMarkerClusterer] = useState(null);
  const [markers, setMarkers] = useState([]);

  const onLoad = useCallback((map) => {
    setMap(map);
    
    // Initialize marker clusterer when MarkerClusterer is available
    if (window.google && window.google.maps) {
      import('@googlemaps/markerclusterer').then(({ MarkerClusterer }) => {
        const clusterer = new MarkerClusterer({ map });
        setMarkerClusterer(clusterer);
      }).catch(() => {
        // Fallback: continue without clustering
        console.warn('MarkerClusterer not available, continuing without clustering');
      });
    }
    
    // Initial search when map loads
    setTimeout(() => {
      onBoundsChanged(map);
    }, 1000);
  }, [onBoundsChanged]);

  const onIdle = useCallback(() => {
    if (map) {
      // Trigger search when map stops moving to get hotels for new area
      onBoundsChanged(map);
    }
  }, [map, onBoundsChanged]);

  const handleMarkerClick = (hotel) => {
    setInfoWindow(hotel);
    onMarkerClick(hotel);
  };

  const getMarkerIcon = (hotel) => {
    const isSelected = selectedHotel && selectedHotel.id === hotel.id;
    const color = isSelected ? '%23E63946' : '%23457B9D';
    const size = isSelected ? 32 : 28;
    
    // Custom hotel icon SVG
    const hotelIcon = `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"%3E%3Cpath d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H9V7H7V6c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2v1zm-8 2h6v2h-6V9zm0 3h6v2h-6v-2zm-8 3h14v2H3v-2z"/%3E%3C/svg%3E`;
    
    return {
      url: hotelIcon,
      scaledSize: new window.google.maps.Size(size, size),
      anchor: new window.google.maps.Point(size/2, size)
    };
  };

  // Update markers when hotels change
  useEffect(() => {
    if (!map) return;

    // Clear existing markers
    markers.forEach(marker => marker.setMap(null));
    if (markerClusterer) {
      markerClusterer.clearMarkers();
    }

    // Get current map bounds
    const bounds = map.getBounds();
    if (!bounds) return;

    // Filter hotels within current map bounds
    const visibleHotels = hotels.filter(hotel => {
      const position = new window.google.maps.LatLng(hotel.location.lat, hotel.location.lng);
      return bounds.contains(position);
    });

    // Create new markers only for visible hotels
    const newMarkers = visibleHotels.map((hotel) => {
      const marker = new window.google.maps.Marker({
        position: { lat: hotel.location.lat, lng: hotel.location.lng },
        icon: getMarkerIcon(hotel),
        title: hotel.name,
        map: markerClusterer ? null : map // Only set map if no clusterer
      });

      marker.addListener('click', () => handleMarkerClick(hotel));
      return marker;
    });

    setMarkers(newMarkers);
    
    // Add to clusterer if available, otherwise markers are already on map
    if (markerClusterer) {
      markerClusterer.addMarkers(newMarkers);
    }
  }, [hotels, map, markerClusterer, selectedHotel]);

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      options={mapOptions}
      onLoad={onLoad}
      onIdle={onIdle}
    >
      {infoWindow && (
        <InfoWindow
          position={{
            lat: infoWindow.location.lat,
            lng: infoWindow.location.lng,
          }}
          onCloseClick={() => setInfoWindow(null)}
        >
          <div style={{ 
            maxWidth: '280px', 
            padding: '12px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '18px', marginRight: '8px' }}>🏨</span>
              <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>
                {infoWindow.name}
              </h4>
            </div>
            
            {infoWindow.tourism_type && (
              <div style={{ 
                display: 'inline-block',
                background: '#E63946',
                color: 'white',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '10px',
                fontWeight: '500',
                textTransform: 'capitalize',
                marginBottom: '8px'
              }}>
                {infoWindow.tourism_type}
              </div>
            )}
            
            {infoWindow.rating && (
              <p style={{ margin: '4px 0', fontSize: '13px', color: '#f59e0b' }}>
                ⭐ {infoWindow.rating} stars
              </p>
            )}
            
            {infoWindow.vicinity && (
              <p style={{ margin: '6px 0', fontSize: '12px', color: '#6b7280', lineHeight: '1.4' }}>
                📍 {infoWindow.vicinity}
              </p>
            )}
            
            {infoWindow.amenities && (
              <div style={{ margin: '8px 0', fontSize: '11px' }}>
                {infoWindow.amenities.wifi && <span style={{ marginRight: '8px', color: '#10b981' }}>📶 WiFi</span>}
                {infoWindow.amenities.parking && <span style={{ marginRight: '8px', color: '#3b82f6' }}>🅿️ Parking</span>}
                {infoWindow.amenities.restaurant && <span style={{ color: '#f59e0b' }}>🍽️ Restaurant</span>}
              </div>
            )}
            
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              {infoWindow.website && (
                <a 
                  href={infoWindow.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{
                    padding: '6px 12px',
                    background: '#E63946',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: '500'
                  }}
                >
                  Visit Website
                </a>
              )}
              <a 
                href={`https://www.booking.com/search.html?ss=${encodeURIComponent(infoWindow.name)}`}
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  padding: '6px 12px',
                  background: '#457B9D',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  fontSize: '11px',
                  fontWeight: '500'
                }}
              >
                Book Now
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default MapComponent;