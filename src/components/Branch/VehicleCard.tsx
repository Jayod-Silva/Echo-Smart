import { Truck, Fuel, Wrench, MapPin } from 'lucide-react';
import { Vehicle } from '../../lib/supabase';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'on_route': return 'bg-blue-100 text-blue-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFuelLevelColor = (level: number) => {
    if (level >= 70) return 'bg-green-500';
    if (level >= 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Truck className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{vehicle.vehicle_id}</h3>
            <p className="text-sm text-gray-600">{vehicle.type}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(vehicle.status)}`}>
            {vehicle.status}
          </span>
          <span className={`px-2 py-1 text-xs rounded-full ${getAvailabilityColor(vehicle.availability)}`}>
            {vehicle.availability.replace('_', ' ')}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Capacity:</span>
          <span className="font-medium text-gray-900">{vehicle.capacity || 'N/A'}</span>
        </div>

        {vehicle.fuel_level !== undefined && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-1">
                <Fuel className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">Fuel Level:</span>
              </div>
              <span className="font-medium text-gray-900">{vehicle.fuel_level}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${getFuelLevelColor(vehicle.fuel_level)}`}
                style={{ width: `${vehicle.fuel_level}%` }}
              ></div>
            </div>
          </div>
        )}

        {vehicle.current_location && (
          <div className="flex items-center space-x-2 text-sm">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Location:</span>
            <span className="font-medium text-gray-900">{vehicle.current_location}</span>
          </div>
        )}

        {vehicle.last_maintenance && (
          <div className="flex items-center space-x-2 text-sm">
            <Wrench className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Last Maintenance:</span>
            <span className="font-medium text-gray-900">
              {new Date(vehicle.last_maintenance).toLocaleDateString()}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Total Jobs:</span>
          <span className="font-medium text-gray-900">{vehicle.total_jobs || 0}</span>
        </div>
      </div>
    </div>
  );
}