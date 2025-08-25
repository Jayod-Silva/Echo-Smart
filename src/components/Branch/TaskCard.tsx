import { Clock, User, Calendar } from 'lucide-react';
import { Task } from '../../lib/supabase';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900">{task.title}</h3>
          {task.description && (
            <p className="text-sm text-gray-600 mt-1">{task.description}</p>
          )}
        </div>
        <div className="flex space-x-2">
          <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(task.status)}`}>
            {task.status.replace('_', ' ')}
          </span>
        </div>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        {task.assigned_by && (
          <div className="flex items-center space-x-2">
            <User className="w-4 h-4" />
            <span>Assigned by: {task.assigned_by}</span>
          </div>
        )}

        {task.task_date && (
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>Task Date: {new Date(task.task_date).toLocaleDateString()}</span>
          </div>
        )}

        {task.due_date && (
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>Due: {new Date(task.due_date).toLocaleDateString()}</span>
          </div>
        )}

        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4" />
          <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
        </div>
      </div>

      {task.status === 'pending' && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
              Start Task
            </button>
            <button className="flex-1 bg-gray-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {task.status === 'in_progress' && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button className="w-full bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">
            Mark Complete
          </button>
        </div>
      )}
    </div>
  );
}