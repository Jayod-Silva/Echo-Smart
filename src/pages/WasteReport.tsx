
import Navbar from '../components/Navbar';
import { useState, useEffect } from 'react';
import { AlertTriangle, Menu } from 'lucide-react';
import MapComponent from '../components/MapComponent';
import ReportForm from '../components/ReportForm';
import ReportsSidebar from '../components/ReportsSidebar';
import { WasteReport as WasteReportType, MapPosition } from '../types';
import { getAllReports } from '../services/reportService';

function WasteReport() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<MapPosition | null>(null);
  const [userLocation, setUserLocation] = useState<MapPosition | null>(null);
  const [reports, setReports] = useState<WasteReportType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    loadReports();
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    setIsGettingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsGettingLocation(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setIsGettingLocation(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 30000,
          maximumAge: 60000
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
      setIsGettingLocation(false);
    }
  };

  const loadReports = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const existingReports = await getAllReports();
      setReports(existingReports);
    } catch (err) {
      console.error('Error loading reports:', err);
      setError('Failed to load existing reports. Please check your Supabase connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMapClick = (position: MapPosition) => {
    setSelectedPosition(position);
    setIsFormOpen(true);
  };

  const handleReportFromCurrentLocation = () => {
    if (userLocation) {
      setSelectedPosition(userLocation);
      setIsFormOpen(true);
    }
  };

  const handleReportSubmitted = (newReport: WasteReportType) => {
    setReports(prev => [newReport, ...prev]);
    setSelectedPosition(null);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setTimeout(() => {
      setSelectedPosition(null);
    }, 300);
  };

  if (isLoading) {
    return (
      <div className="h-screen w-full bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading waste reports...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-full bg-gray-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Connection Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500 mb-4">
            Please make sure you have connected to Supabase by clicking the "Connect to Supabase" button in the top right.
          </p>
          <button
            onClick={loadReports}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="relative h-screen flex flex-col md:flex-row overflow-hidden">
        {/* Sidebar toggle for mobile */}
        <button
          className="absolute top-[70px] left-2 z-50 p-2 bg-white rounded-full shadow-md md:hidden"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <Menu className="w-5 h-5 text-emerald-600" />
        </button>

        {/* Sidebar */}
        <div
          className={`fixed md:static top-0 left-0 h-full md:h-auto w-80 md:w-96 z-40 bg-white transition-transform duration-300 ease-in-out transform ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } md:translate-x-0`}
        >
          <ReportsSidebar
            reports={reports}
            isOpen={true}
            onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
            onReportFromCurrentLocation={handleReportFromCurrentLocation}
            userLocation={userLocation}
            isGettingLocation={isGettingLocation}
            onGetCurrentLocation={getCurrentLocation}
          />
        </div>

        {/* Main Map and UI */}
        <div className="flex-1 relative">
          <MapComponent
            onMapClick={handleMapClick}
            selectedPosition={selectedPosition}
            userLocation={userLocation}
            reports={reports}
          />

          {/* Report Stats - Positioned dynamically based on sidebar state */}
          <div className={`absolute top-28 transition-all duration-300 bg-white rounded-lg shadow-lg p-4 z-40 ${
            isSidebarOpen ? 'right-4' : 'right-4'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-700">Report Statistics</h3>
            </div>
            
            <div className="space-y-1 text-xs">
              
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <span>Pending: {reports.filter(r => r.status === 'pending').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span>Approved: {reports.filter(r => r.status === 'approved').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                <span>Acknowledged: {reports.filter(r => r.status === 'acknowledged').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span>In Progress: {reports.filter(r => r.status === 'in_progress').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                <span>Dispatched: {reports.filter(r => r.status === 'dispatched').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span>Completed: {reports.filter(r => r.status === 'completed').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-600"></div>
                <span>Resolved: {reports.filter(r => r.status === 'resolved').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span>Invalid: {reports.filter(r => r.status === 'invalid').length}</span>
              </div>
            </div>
          </div>


          {/* Help Box */}
          <div className="absolute bottom-6 right-6 transition-all duration-300 bg-white rounded-lg shadow-lg p-3 z-40 max-w-xs text-sm text-gray-600">
            <p>
              <strong>Click on the map</strong> to select a location and report waste,
              or use your current location from the sidebar.
            </p>
          </div>

          {/* Report Form Modal */}
          <ReportForm
            isOpen={isFormOpen}
            onClose={handleCloseForm}
            selectedPosition={selectedPosition}
            onReportSubmitted={handleReportSubmitted}
          />
        </div>
      </div>
    </>
  );
}

export default WasteReport;
