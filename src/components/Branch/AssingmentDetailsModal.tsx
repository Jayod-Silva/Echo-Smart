import { useState } from 'react';
import { X, MapPin, Clock, User, Truck, CheckCircle, Star, Image as ImageIcon } from 'lucide-react';
import { BranchAssignment, Worker, Vehicle, updateBranchAssignment } from '../../lib/supabase';

interface AssignmentDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignment: BranchAssignment;
  workers: Worker[];
  vehicles: Vehicle[];
  onUpdate: () => void;
}

export function AssignmentDetailsModal({ 
  isOpen, 
  onClose, 
  assignment, 
  onUpdate 
}: AssignmentDetailsModalProps) {
  const [loading, setLoading] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const updateStatus = async (newStatus: string) => {
    setLoading(true);
    try {
      const updates: any = { status: newStatus };
      
      if (newStatus === 'completed') {
        updates.completed_at = new Date().toISOString();
      } else if (newStatus === 'verified') {
        updates.verified_at = new Date().toISOString();
        updates.verified_by = 'Branch Manager';
      }

      await updateBranchAssignment(assignment.id, updates);
      onUpdate();
    } catch (error) {
      console.error('Error updating assignment:', error);
      alert('Error updating assignment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending_assignment': return 'bg-yellow-100 text-yellow-800';
      case 'assigned': return 'bg-blue-100 text-blue-800';
      case 'in_progress': return 'bg-indigo-100 text-indigo-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'verified': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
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
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Assignment Details</h2>
              <p className="text-sm text-gray-500 mt-1">{assignment.location}</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto max-h-[calc(90vh-160px)]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Details */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <div>
                        <h3 className="font-semibold text-gray-900">{assignment.location}</h3>
                        <p className="text-sm text-gray-600">{assignment.district}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <span className={`px-3 py-1 text-sm rounded-full ${getPriorityColor(assignment.priority)}`}>
                        {assignment.priority} priority
                      </span>
                      <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(assignment.status)}`}>
                        {assignment.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                      <p className="text-gray-700 bg-white p-3 rounded-md">{assignment.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">Waste Type</h4>
                        <p className="text-gray-700 capitalize">{assignment.waste_type}</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">Assigned Date</h4>
                        <p className="text-gray-700">{new Date(assignment.assigned_at).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {assignment.notes && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Notes</h4>
                        <p className="text-gray-700 bg-blue-50 p-3 rounded-md">{assignment.notes}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Images */}
                {assignment.images && assignment.images.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                      <ImageIcon className="w-5 h-5 mr-2" />
                      Evidence Photos ({assignment.images.length})
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {assignment.images.map((image, index) => (
                        <div 
                          key={index}
                          className="aspect-square bg-gray-200 rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => setSelectedImageIndex(index)}
                        >
                          <img 
                            src={image} 
                            alt={`Evidence ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Panel */}
              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-lg p-6 sticky top-0">
                  <h3 className="font-semibold text-gray-900 mb-4">Actions</h3>
                  
                  <div className="space-y-3">
                    {assignment.status === 'in_progress' && (
                      <button
                        onClick={() => updateStatus('completed')}
                        disabled={loading}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Mark as Completed</span>
                      </button>
                    )}

                    {assignment.status === 'completed' && (
                      <button
                        onClick={() => updateStatus('verified')}
                        disabled={loading}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50"
                      >
                        <Star className="w-4 h-4" />
                        <span>Verify Completion</span>
                      </button>
                    )}

                    {assignment.status === 'verified' && (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-center">
                        <Star className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                        <p className="text-sm font-medium text-emerald-800">Task Verified</p>
                        <p className="text-xs text-emerald-600">Assignment completed successfully</p>
                      </div>
                    )}
                  </div>

                  {/* Assignment Info */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <h4 className="font-medium text-gray-900 mb-3">Assignment Info</h4>
                    <div className="space-y-3 text-sm">
                      {assignment.assigned_worker && (
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">Worker:</span>
                          <span className="font-medium text-gray-900">{assignment.assigned_worker}</span>
                        </div>
                      )}
                      {assignment.assigned_vehicle && (
                        <div className="flex items-center space-x-2">
                          <Truck className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">Vehicle:</span>
                          <span className="font-medium text-gray-900">{assignment.assigned_vehicle}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">Created:</span>
                        <span className="font-medium text-gray-900">{new Date(assignment.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImageIndex !== null && assignment.images && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-60">
          <div className="relative max-w-4xl max-h-[90vh]">
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 bg-black bg-opacity-50 rounded-full p-2"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={assignment.images[selectedImageIndex]}
              alt={`Evidence ${selectedImageIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-2 rounded-lg">
              Image {selectedImageIndex + 1} of {assignment.images.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}