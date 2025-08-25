import React, { useState, useEffect } from 'react';
import { Report } from '../../types';
import { MapPin, Calendar, Coins, Clock, CheckCircle, XCircle, Search, Filter, X } from 'lucide-react';
import { apiService } from '../../services/api';

interface ReportHistoryProps {
  reports: Report[];
  onReportsUpdate: (reports: Report[]) => void;
}

const ReportHistory: React.FC<ReportHistoryProps> = ({ reports, onReportsUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  const getStatusIcon = (status: Report['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: Report['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getWasteTypeColor = (type: Report['type']) => {
    switch (type) {
      case 'plastic':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'metal':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'organic':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'electronic':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'hazardous':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      await applyFilters();
      return;
    }

    setIsLoading(true);
    try {
      const searchResults = await apiService.searchReports(searchTerm);
      onReportsUpdate(searchResults);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const applyFilters = async () => {
    setIsLoading(true);
    try {
      const filteredReports = await apiService.getUserReports(statusFilter, dateFilter);
      onReportsUpdate(filteredReports);
    } catch (error) {
      console.error('Filter failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const clearFilters = async () => {
    setSearchTerm('');
    setStatusFilter('all');
    setDateFilter('all');
    setIsLoading(true);
    try {
      const allReports = await apiService.getUserReports();
      onReportsUpdate(allReports);
    } catch (error) {
      console.error('Clear filters failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (statusFilter !== 'all' || dateFilter !== 'all') {
      applyFilters();
    }
  }, [statusFilter, dateFilter]);

  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-lg h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Report History</h3>
        <div className="text-sm text-gray-500">
          {reports.length} report{reports.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4 mb-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search reports by title, description, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#11a37f] focus:border-[#11a37f] outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm('');
                applyFilters();
              }}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#11a37f] focus:border-[#11a37f] outline-none"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="completed">Completed</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#11a37f] focus:border-[#11a37f] outline-none"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>

          {(statusFilter !== 'all' || dateFilter !== 'all' || searchTerm) && (
            <button
              onClick={clearFilters}
              className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-4 max-h-[500px] overflow-y-auto">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#11a37f] mx-auto"></div>
            <p className="text-gray-500 mt-2">Loading reports...</p>
          </div>
        ) : reports.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">📋</div>
            <p className="text-gray-500">No reports found</p>
          </div>
        ) : (
          reports.map((report) => (
            <div key={report.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-5 hover:bg-gray-100 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getWasteTypeColor(report.type)}`}>
                      {report.type}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 border ${getStatusColor(report.status)}`}>
                      {getStatusIcon(report.status)}
                      {report.status}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{report.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                </div>
                <div className="flex items-center gap-1 text-[#11a37f] font-bold ml-4">
                  <Coins className="h-5 w-5" />
                  <span>{report.tokensEarned}</span>
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(report.submissionDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span className="truncate max-w-[200px]">{report.location.address}</span>
                </div>
              </div>

              {/* Images */}
              {report.images.length > 0 && (
                <div className="flex gap-2">
                  {report.images.slice(0, 3).map((image, index) => (
                    <img 
                      key={index}
                      src={image}
                      alt={`Report ${index + 1}`}
                      className="w-16 h-16 object-cover rounded-xl border border-gray-200"
                    />
                  ))}
                  {report.images.length > 3 && (
                    <div className="w-16 h-16 bg-gray-200 rounded-xl border border-gray-300 flex items-center justify-center">
                      <span className="text-xs text-gray-600 font-medium">+{report.images.length - 3}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReportHistory;