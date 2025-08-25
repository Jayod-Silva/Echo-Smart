import React from 'react';
import { Notification } from '../../types';
import { X, Bell, Coins, CheckCircle, Trophy, Clock, AlertCircle } from 'lucide-react';

interface NotificationModalProps {
  isOpen: boolean;
  notifications: Notification[];
  onClose: () => void;
  onNotificationRead: (notificationId: string) => void;
}

const NotificationModal: React.FC<NotificationModalProps> = ({ 
  isOpen, 
  notifications, 
  onClose, 
  onNotificationRead 
}) => {
  if (!isOpen) return null;

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'token_earned':
        return <Coins className="h-5 w-5 text-[#11a37f]" />;
      case 'report_approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'report_rejected':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'leaderboard_update':
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-400" />;
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      onNotificationRead(notification.id);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[600px] flex flex-col border border-gray-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Bell className="h-5 w-5 text-gray-700" />
            Notifications
          </h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-6">
          {notifications.length === 0 ? (
            <div className="text-center py-8">
              <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No notifications yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div 
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all duration-200 ${
                    notification.read 
                      ? 'bg-gray-50 hover:bg-gray-100 border border-gray-200' 
                      : 'bg-gradient-to-r from-[#11a37f]/10 to-[#159d9d]/10 hover:from-[#11a37f]/20 hover:to-[#159d9d]/20 border-l-4 border-[#11a37f]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {notification.title}
                      </h4>
                      <p className="text-sm text-gray-600 mb-2">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span>{formatTime(notification.timestamp)}</span>
                        {!notification.read && (
                          <span className="ml-auto w-2 h-2 bg-[#11a37f] rounded-full"></span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200">
          <button 
            onClick={onClose}
            className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-colors duration-200 font-medium border border-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationModal;