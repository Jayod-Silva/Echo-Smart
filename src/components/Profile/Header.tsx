import React from 'react';
import { User, Notification } from '../../types';
import { Bell, Coins, FileText, LogOut, MapPin } from 'lucide-react';

interface HeaderProps {
  user: User;
  notifications: Notification[];
  onNotificationToggle: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, notifications, onNotificationToggle }) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    // Clear all session and local storage
    sessionStorage.clear();
    localStorage.clear();
    
    // Clear any cookies if needed
    document.cookie.split(";").forEach(function(c) { 
      document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
    });
    
    // Redirect to login page immediately
    window.location.replace('/login');
  };

  return (
    <div className="bg-gradient-to-l from-[#07829d] to-[#04865e] rounded-3xl border border-gray-200 p-8 shadow-lg mt-20">
      <div className="flex items-center justify-between">
        {/* Left Side - User Info */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white mb-2 ml-[210px]">
            {user.username}
          </h1>
          <p className="text-white/75 text-md ml-[220px]">{user.email}</p>
          
          <div className="flex items-center text-white/75 text-sm ml-[220px] mt-2 gap-2">
            <MapPin className="w-4 h-4" />
            <span>{user.address}</span>
          </div>
        </div>

        {/* Right Side - Stats and Notification */}
        <div className="flex items-center gap-6">
          {/* Total Tokens */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center min-w-[140px] border border-[#11a37f]/20">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Coins className="h-6 w-6 text-yellow-500" />
              <span className="text-sm font-medium text-white">Total Tokens</span>
            </div>
            <div className="text-2xl font-bold text-yellow-500">
              {user.totalTokens.toLocaleString()}
            </div>
          </div>

          {/* Submitted Reports */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 text-center min-w-[140px] border border-none">
            <div className="flex items-center justify-center gap-2 mb-2">
              <FileText className="h-5 w-5 text-white" />
              <span className="text-sm font-medium text-white">Submitted Reports</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {user.submittedReports}
            </div>
          </div>

          {/* Notification and Logout Section */}
          <div className="flex flex-col items-center gap-2">
            {/* Notification Bell - Scaled down and moved up */}
            <button 
              onClick={onNotificationToggle}
              className="relative p-2 bg-white/30 backdrop-blur-sm hover:bg-white/40 rounded-full transition-all duration-300 border border-none -mt-2"
            >
              <Bell className="h-5 w-5 text-white" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold text-[10px]">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Logout Button */}
            <button 
              onClick={handleLogout}
              className="p-2 bg-red-500/80 backdrop-blur-sm hover:bg-red-600/90 rounded-full transition-all duration-300 border border-none group"
              title="Logout"
            >
              <LogOut className="h-4 w-4 text-white group-hover:scale-110 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;