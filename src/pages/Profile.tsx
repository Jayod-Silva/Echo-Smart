import React, { useState, useEffect } from 'react';
import { User, Report, Notification, LeaderboardUser } from '../types';
import { apiService } from '../services/api';
import Header from '../components/Profile/Header';
import ProfileSection from '../components/Profile/ProfileSection';
import ProfileEdit from '../components/Profile/ProfileEdit';
import ReportHistory from '../components/Profile/ReportHistory';
import TokenLeaderboard from '../components/Profile/TokenLeaderBoard';
import HowToEarnTokens from '../components/Profile/HowToEarnMoney';
import NotificationModal from '../components/Profile/NotificationModal';
import { Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';

const UserProfile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [userData, reportsData, notificationsData, leaderboardData] = await Promise.all([
        apiService.getCurrentUser(),
        apiService.getUserReports(),
        apiService.getNotifications(),
        apiService.getLeaderboard()
      ]);

      setUser(userData);
      setReports(reportsData);
      setNotifications(notificationsData);
      setLeaderboard(leaderboardData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (updatedUser: User) => {
    setUser(updatedUser);
    // Refresh leaderboard to reflect changes
    try {
      const leaderboardData = await apiService.getLeaderboard();
      setLeaderboard(leaderboardData);
    } catch (error) {
      console.error('Error refreshing leaderboard:', error);
    }
  };

  const handleProfilePictureUpdate = async (newImageUrl: string) => {
    if (user) {
      const updatedUser = { ...user, profilePicture: newImageUrl };
      setUser(updatedUser);
      // Refresh leaderboard to reflect profile picture changes
      try {
        const leaderboardData = await apiService.getLeaderboard();
        setLeaderboard(leaderboardData);
      } catch (error) {
        console.error('Error refreshing leaderboard:', error);
      }
    }
  };

  const handleNotificationToggle = () => {
    setShowNotifications(!showNotifications);
  };

  const handleNotificationRead = async (notificationId: string) => {
    await apiService.markNotificationAsRead(notificationId);
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
  };

  const handleReportsUpdate = (updatedReports: Report[]) => {
    setReports(updatedReports);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#11a37f] mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Unable to load user profile</p>
        </div>
      </div>
    );
  }

  // Add a logout handler
  const handleLogout = () => {
    // Implement your logout logic here, e.g., clearing tokens, redirecting, etc.
    // For example:
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <Header 
          user={user}
          notifications={notifications}
          onNotificationToggle={handleNotificationToggle}
          onLogout={handleLogout}
        />

        {/* Main Layout Grid */}
        <div className="grid grid-cols-12 gap-6 mt-6">
          {/* Left Column - Profile Picture and Edit */}
          <div className="col-span-12 lg:col-span-3">
            <div className="relative -mt-16 z-10">
              <ProfileSection 
                user={user}
                onProfilePictureUpdate={handleProfilePictureUpdate}
              />
            </div>
            
            {/* Profile Edit Section */}
            <div className="mt-6">
              <ProfileEdit 
                user={user}
                onProfileUpdate={handleProfileUpdate}
              />
            </div>
          </div>

          {/* Center Column - Report History (reduced width) */}
          <div className="col-span-12 lg:col-span-5">
            <ReportHistory 
              reports={reports} 
              onReportsUpdate={handleReportsUpdate}
            />
          </div>

          {/* Right Column - Leaderboard (increased width) */}
          <div className="col-span-12 lg:col-span-4 relative z-100 -mb-[341px]">
            <div className="min-h-[460px] h-full">
                <TokenLeaderboard leaderboard={leaderboard} currentUser={user} />
            </div>
          </div>
        </div>

        {/* Bottom Section - How to Earn Tokens */}
        <div className="mt-6">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-9">
              <HowToEarnTokens />
            </div>
          </div>
        </div>

        {/* Notification Modal */}
        <NotificationModal 
          isOpen={showNotifications}
          notifications={notifications}
          onClose={() => setShowNotifications(false)}
          onNotificationRead={handleNotificationRead}
        />
      </div>
    </div>
    </>
  );
};

export default UserProfile;