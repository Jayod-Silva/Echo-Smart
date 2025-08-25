import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { LatLngExpression, Icon, divIcon } from 'leaflet';
import { 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  User, 
  Calendar,
  Circle,
  Eye,
  CheckCircle2,
  Truck,
  Check,
  X
} from 'lucide-react';

import { WasteReport, MapPosition } from '../types';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapComponentProps {
  onMapClick: (position: MapPosition) => void;
  selectedPosition: MapPosition | null;
  userLocation: MapPosition | null;
  reports: WasteReport[];
}

const MapClickHandler: React.FC<{ onMapClick: (position: MapPosition) => void }> = ({ onMapClick }) => {
  useMapEvents({
    click: (e) => {
      onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
};

const createCustomIcon = (status: string) => {
  let color;
  
  switch (status) {
    case 'new':
      color = '#9CA3AF'; // Gray
      break;
    case 'pending':
      color = '#F59E0B'; // Amber
      break;
    case 'under_review':
      color = '#8B5CF6'; // Purple
      break;
    case 'acknowledged':
      color = '#6366F1'; // Indigo
      break;
    case 'in_progress':
      color = '#3B82F6'; // Blue
      break;
    case 'dispatched':
      color = '#06B6D4'; // Cyan
      break;
    case 'completed':
      color = '#10B981'; // Emerald
      break;
    case 'resolved':
      color = '#059669'; // Green
      break;
    case 'invalid':
      color = '#EF4444'; // Red
      break;
    default:
      color = '#F59E0B'; // Default amber
  }
  
  return divIcon({
    html: `
      <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white shadow-lg" style="background-color: ${color}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      </div>
    `,
    className: 'custom-div-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });
};


const createUserLocationIcon = () => {
  return divIcon({
    html: `
      <div class="flex items-center justify-center w-10 h-10 rounded-full border-3 border-white shadow-lg animate-pulse" style="background-color: #3B82F6">
        <div class="w-4 h-4 rounded-full bg-white"></div>
      </div>
    `,
    className: 'custom-div-icon',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'new':
      return <Circle className="w-4 h-4 text-gray-500" />;
    case 'pending':
      return <AlertCircle className="w-4 h-4 text-amber-500" />;
    case 'under_review':
      return <Eye className="w-4 h-4 text-purple-500" />;
    case 'acknowledged':
      return <CheckCircle2 className="w-4 h-4 text-indigo-500" />;
    case 'in_progress':
      return <Clock className="w-4 h-4 text-blue-500" />;
    case 'dispatched':
      return <Truck className="w-4 h-4 text-cyan-500" />;
    case 'completed':
      return <CheckCircle className="w-4 h-4 text-emerald-500" />;
    case 'resolved':
      return <Check className="w-4 h-4 text-green-600" />;
    case 'invalid':
      return <X className="w-4 h-4 text-red-500" />;
    default:
      return <AlertCircle className="w-4 h-4 text-amber-500" />;
  }
};


const getStatusColor = (status: string) => {
  switch (status) {
    case 'new':
      return 'bg-gray-100 text-gray-800 border-gray-200';
    case 'pending':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'under_review':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'acknowledged':
      return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    case 'in_progress':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'dispatched':
      return 'bg-cyan-100 text-cyan-800 border-cyan-200';
    case 'completed':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'resolved':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'invalid':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-amber-100 text-amber-800 border-amber-200';
  }
};


const MapComponent: React.FC<MapComponentProps> = ({ 
  onMapClick, 
  selectedPosition, 
  userLocation, 
  reports 
}) => {
  const defaultCenter: LatLngExpression = userLocation 
    ? [userLocation.lat, userLocation.lng] 
    : [6.9271, 79.8612]; // Colombo, Sri Lanka

  return (
    <div className="h-screen w-full relative">
      <MapContainer
        center={defaultCenter}
        zoom={userLocation ? 15 : 13}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapClickHandler onMapClick={onMapClick} />
        
        {/* User location marker */}
        {userLocation && (
          <Marker 
            position={[userLocation.lat, userLocation.lng]}
            icon={createUserLocationIcon()}
          >
            <Popup className="custom-popup">
              <div className="p-3 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="font-medium text-blue-700">Your Location</span>
                </div>
                <p className="text-sm text-gray-600">
                  {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
                </p>
              </div>
            </Popup>
          </Marker>
        )}
        
        {/* Selected position marker */}
        {selectedPosition && (
          <Marker 
            position={[selectedPosition.lat, selectedPosition.lng]}
            icon={divIcon({
              html: `
                <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white shadow-lg animate-pulse" style="background-color: #EF4444">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
              `,
              className: 'custom-div-icon',
              iconSize: [32, 32],
              iconAnchor: [16, 32],
            })}
          />
        )}
        
        {/* Existing reports markers */}
        {reports.map((report) => (
          <Marker
            key={report.id}
            position={[report.latitude, report.longitude]}
            icon={createCustomIcon(report.status)}
          >
            <Popup className="custom-popup">
              <div className="p-4 max-w-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800 capitalize">
                    {report.waste_type.replace('_', ' ')}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)} flex items-center gap-1`}>
                    {getStatusIcon(report.status)}
                    {report.status.replace('_', ' ')}
                  </span>
                </div>
                
                <div className="space-y-2 mb-3">
                  <p className="text-sm text-gray-600">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    {report.location}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>District:</strong> {report.district}
                  </p>
                  <p className="text-sm text-gray-700">
                    <strong>Description:</strong> {report.description}
                  </p>
                </div>
                
                {report.images && report.images.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm font-medium text-gray-700 mb-2">Images:</p>
                    <div className="flex gap-2 overflow-x-auto">
                      {report.images.map((imageUrl, index) => (
                        <img
                          key={index}
                          src={imageUrl}
                          alt={`Report ${index + 1}`}
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200 flex-shrink-0"
                        />
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Reporter Info */}
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>Community Reporter</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(report.created_at || '').toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;