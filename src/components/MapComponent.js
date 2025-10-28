import React, { useState, useCallback } from 'react';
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

  const onLoad = useCallback((map) => {
    setMap(map);
    // Initial search when map loads
    setTimeout(() => {
      onBoundsChanged(map);
    }, 1000);
  }, [onBoundsChanged]);

  const onIdle = useCallback(() => {
    if (map) {
      onBoundsChanged(map);
    }
  }, [map, onBoundsChanged]);

  const handleMarkerClick = (hotel) => {
    setInfoWindow(hotel);
    onMarkerClick(hotel);
  };

  const getMarkerIcon = (hotel) => {
    const isSelected = selectedHotel && selectedHotel.id === hotel.id;
    return {
      url: isSelected 
        ? 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="%23FF4444"%3E%3Cpath d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/%3E%3C/svg%3E'
        : 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="%234285F4"%3E%3Cpath d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/%3E%3C/svg%3E',
      scaledSize: new window.google.maps.Size(isSelected ? 32 : 24, isSelected ? 32 : 24),
    };
  };

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      options={mapOptions}
      onLoad={onLoad}
      onIdle={onIdle}
    >
      {hotels.map((hotel) => (
        <Marker
          key={hotel.id}
          position={{
            lat: hotel.location.lat(),
            lng: hotel.location.lng(),
          }}
          icon={getMarkerIcon(hotel)}
          onClick={() => handleMarkerClick(hotel)}
        />
      ))}

      {infoWindow && (
        <InfoWindow
          position={{
            lat: infoWindow.location.lat(),
            lng: infoWindow.location.lng(),
          }}
          onCloseClick={() => setInfoWindow(null)}
        >
          <div style={{ maxWidth: '200px' }}>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '14px' }}>
              {infoWindow.name}
            </h4>
            {infoWindow.rating && (
              <p style={{ margin: '4px 0', fontSize: '12px' }}>
                ⭐ {infoWindow.rating}/5
              </p>
            )}
            {infoWindow.vicinity && (
              <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
                {infoWindow.vicinity}
              </p>
            )}
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default MapComponent;