import { Clock, User, Truck, CheckCircle, FileText, Award } from 'lucide-react'

function timeAgo(dateString: string) {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return `${seconds} seconds ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minutes ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} months ago`;
  const years = Math.floor(months / 12);
  return `${years} years ago`;
}

interface Activity {
  id: string
  activity_type: string
  entity_type: string
  entity_id: string
  user_id: string
  description: string
  metadata?: any
  created_at: string
}

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'status_update':
        return <Clock className="w-4 h-4 text-blue-500" />
      case 'assignment':
        return <Truck className="w-4 h-4 text-green-500" />
      case 'verification':
        return <CheckCircle className="w-4 h-4 text-purple-500" />
      case 'token_reward':
        return <Award className="w-4 h-4 text-yellow-500" />
      case 'report_submission':
        return <FileText className="w-4 h-4 text-blue-500" />
      case 'user_registration':
        return <User className="w-4 h-4 text-green-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'status_update':
        return 'bg-blue-50'
      case 'assignment':
        return 'bg-green-50'
      case 'verification':
        return 'bg-purple-50'
      case 'token_reward':
        return 'bg-yellow-50'
      case 'report_submission':
        return 'bg-blue-50'
      case 'user_registration':
        return 'bg-green-50'
      default:
        return 'bg-gray-50'
    }
  }

  if (!activities || activities.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="text-center py-8">
          <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No recent activities</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`flex-shrink-0 w-8 h-8 ${getActivityColor(activity.activity_type)} rounded-full flex items-center justify-center`}>
              {getActivityIcon(activity.activity_type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{activity.description}</p>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <span>{activity.entity_type}</span>
                <span className="mx-1">•</span>
                <span>{timeAgo(activity.created_at)}</span>
              </div>
              {activity.metadata && (
                <div className="mt-1">
                  {activity.metadata.tokens_awarded && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      +{activity.metadata.tokens_awarded} tokens
                    </span>
                  )}
                  {activity.metadata.new_status && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {activity.metadata.new_status}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}