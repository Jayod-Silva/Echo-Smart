import React from 'react';
import {
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  Navigation,
  Loader2,
} from 'lucide-react';
import { WasteReport, MapPosition } from '../types';

interface ReportsSidebarProps {
  reports: WasteReport[];
  isOpen: boolean;
  onToggle: () => void;
  onReportFromCurrentLocation: () => void;
  userLocation: MapPosition | null;
  isGettingLocation: boolean;
  onGetCurrentLocation: () => void;
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="w-4 h-4 text-emerald-500" />;
    case 'in_progress':
      return <Clock className="w-4 h-4 text-blue-500" />;
    default:
      return <AlertCircle className="w-4 h-4 text-amber-500" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'in_progress':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    default:
      return 'bg-amber-100 text-amber-800 border-amber-200';
  }
};

const getWasteTypeColor = (wasteType: string) => {
  const colors: Record<string, string> = {
    plastic: 'bg-red-100 text-red-800',
    organic: 'bg-green-100 text-green-800',
    electronic: 'bg-purple-100 text-purple-800',
    metal: 'bg-gray-100 text-gray-800',
    glass: 'bg-blue-100 text-blue-800',
    paper: 'bg-yellow-100 text-yellow-800',
    textile: 'bg-pink-100 text-pink-800',
    hazardous: 'bg-red-200 text-red-900',
    construction: 'bg-orange-100 text-orange-800',
    other: 'bg-indigo-100 text-indigo-800',
  };
  return colors[wasteType] || 'bg-gray-100 text-gray-800';
};

const ReportsSidebar: React.FC<ReportsSidebarProps> = ({
  reports,
  isOpen,
  onReportFromCurrentLocation,
  userLocation,
  isGettingLocation,
  onGetCurrentLocation,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 sm:inset-auto sm:left-0 sm:top-0 h-full w-full sm:w-96 bg-white shadow-xl z-30 overflow-hidden flex flex-col transition-all duration-300">
      {/* Header */}
      <div className="bg-emerald-500 text-white p-4 h-60 sm:h-60 flex flex-col justify-end">
        <h2 className="text-xl font-semibold mb-3">Waste Reports</h2>

        {/* Location Buttons */}
        <div className="space-y-2">
          <button
            onClick={onGetCurrentLocation}
            disabled={isGettingLocation}
            className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-500 text-white px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
          >
            {isGettingLocation ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Getting Location...
              </>
            ) : (
              <>
                <Navigation className="w-4 h-4" />
                Get Current Location
              </>
            )}
          </button>

          {userLocation && (
            <button
              onClick={onReportFromCurrentLocation}
              className="w-full bg-white text-emerald-600 hover:bg-emerald-50 px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium"
            >
              <MapPin className="w-4 h-4" />
              Report from Current Location
            </button>
          )}
        </div>
      </div>

      {/* Report List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {reports.length === 0 ? (
          <div className="text-center py-8">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No waste reports yet</p>
            <p className="text-sm text-gray-400 mt-1">
              Click on the map to create the first report
            </p>
          </div>
        ) : (
          reports.map((report) => (
            <div
              key={report.id}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
            >
              {/* Waste Type + Status */}
              <div className="flex items-start justify-between mb-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getWasteTypeColor(
                    report.waste_type
                  )}`}
                >
                  {report.waste_type.replace('_', ' ')}
                </span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                    report.status
                  )} flex items-center gap-1`}
                >
                  {getStatusIcon(report.status)}
                  {report.status.replace('_', ' ')}
                </span>
              </div>

              {/* Location */}
              <div className="mb-3">
                <div className="flex items-start gap-2 mb-1">
                  <MapPin className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-700 font-medium">
                      {report.location}
                    </p>
                    <p className="text-xs text-gray-500">{report.district}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {report.description}
              </p>

              {/* Images */}
              {report.images && report.images.length > 0 && (
                <div className="mb-3">
                  <div className="flex gap-2 overflow-x-auto">
                    {report.images.slice(0, 3).map((imageUrl, index) => (
                      <img
                        key={index}
                        src={imageUrl}
                        alt={`Report ${index + 1}`}
                        className="w-12 h-12 object-cover rounded-lg border border-gray-200 flex-shrink-0"
                      />
                    ))}
                    {report.images.length > 3 && (
                      <div className="w-12 h-12 bg-gray-200 rounded-lg border border-gray-200 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-gray-500">
                          +{report.images.length - 3}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Reporter Info */}
              <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  <span>Community Reporter</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>
                    {new Date(report.created_at || '').toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-gray-500 text-center">
          Total Reports: {reports.length}
        </p>
      </div>
    </div>
  );
};

export default ReportsSidebar;
