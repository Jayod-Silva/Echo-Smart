import { User, Mail, Phone, Edit, Trash2 } from 'lucide-react';
import { Worker } from '../../lib/supabase';

interface WorkerCardProps {
  worker: Worker;
  onEdit: () => void;
  onDelete: () => void;
}

export function WorkerCard({ worker, onEdit, onDelete }: WorkerCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'busy': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'driver': return 'bg-blue-100 text-blue-800';
      case 'collector': return 'bg-purple-100 text-purple-800';
      case 'supervisor': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{worker.name}</h3>
            <div className="flex space-x-2 mt-1">
              <span className={`px-2 py-1 text-xs rounded-full ${getRoleColor(worker.role)}`}>
                {worker.role}
              </span>
              <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(worker.status)}`}>
                {worker.status}
              </span>
            </div>
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={onEdit}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <Mail className="w-4 h-4" />
          <span>{worker.email}</span>
        </div>
        {worker.phone && (
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4" />
            <span>{worker.phone}</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
        <span>Joined {new Date(worker.created_at).toLocaleDateString()}</span>
      </div>
    </div>
  );
}