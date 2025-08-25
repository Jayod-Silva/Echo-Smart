import { MapPin, Clock, User, Truck } from 'lucide-react';
import { BranchAssignment } from '../../lib/supabase';

interface AssignmentCardProps {
  assignment: BranchAssignment;
  onClick: () => void;
}

export function AssignmentCard({ assignment, onClick }: AssignmentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending_assignment': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'assigned': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in_progress': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'verified': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <h3 className="font-semibold text-gray-900 truncate">{assignment.location}</h3>
        </div>
        <div className="flex space-x-2">
          <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(assignment.priority)}`}>
            {assignment.priority}
          </span>
          <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(assignment.status)}`}>
            {assignment.status.replace('_', ' ')}
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{assignment.description}</p>

      <div className="space-y-2 text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <span className="font-medium">District:</span>
          <span>{assignment.district}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-medium">Waste Type:</span>
          <span className="capitalize">{assignment.waste_type}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4" />
          <span>{new Date(assignment.created_at).toLocaleDateString()}</span>
        </div>
      </div>

      {assignment.assigned_worker && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center space-x-2 text-sm">
            <User className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">Assigned to:</span>
            <span className="font-medium text-gray-900">{assignment.assigned_worker}</span>
          </div>
          {assignment.assigned_vehicle && (
            <div className="flex items-center space-x-2 text-sm mt-1">
              <Truck className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600">Vehicle:</span>
              <span className="font-medium text-gray-900">{assignment.assigned_vehicle}</span>
            </div>
          )}
        </div>
      )}

      {assignment.images && assignment.images.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>{assignment.images.length} photo{assignment.images.length !== 1 ? 's' : ''} attached</span>
          </div>
        </div>
      )}
    </div>
  );
}