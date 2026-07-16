import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Location } from '../types';

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapPickerProps {
  onLocationSelect: (location: Location) => void;
  initialLocation?: Location;
}

const LocationMarker: React.FC<{ 
  position: [number, number], 
  setPosition: (pos: [number, number]) => void 
}> = ({ position, setPosition }) => {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return <Marker position={position} />;
};

const MapPicker: React.FC<MapPickerProps> = ({ onLocationSelect, initialLocation }) => {
  // Default to Joypurhat, Bangladesh coordinates
  const defaultCenter: [number, number] = [25.0961, 89.0240];
  const [position, setPosition] = useState<[number, number]>(
    initialLocation ? [initialLocation.lat, initialLocation.lng] : defaultCenter
  );

  useEffect(() => {
    // Reverse geocoding simulation (in production, you'd use a real API)
    const getAddress = async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position[0]}&lon=${position[1]}`
        );
        const data = await response.json();
        onLocationSelect({
          lat: position[0],
          lng: position[1],
          address: data.display_name || `${position[0].toFixed(4)}, ${position[1].toFixed(4)}`,
        });
      } catch (error) {
        onLocationSelect({
          lat: position[0],
          lng: position[1],
          address: `Joypurhat - ${position[0].toFixed(4)}, ${position[1].toFixed(4)}`,
        });
      }
    };

    const timer = setTimeout(getAddress, 500);
    return () => clearTimeout(timer);
  }, [position]);

  return (
    <div className="h-[300px] w-full rounded-lg overflow-hidden border-2 border-gray-300">
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker position={position} setPosition={setPosition} />
      </MapContainer>
    </div>
  );
};

export default MapPicker;
