import React from 'react';
import { LeaderboardUser, User } from '../../types';
import { Trophy, Medal, Award, Coins, Crown } from 'lucide-react';

interface TokenLeaderboardProps {
  leaderboard: LeaderboardUser[];
  currentUser: User;
}

const TokenLeaderboard: React.FC<TokenLeaderboardProps> = ({ leaderboard, currentUser }) => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-700">{rank}</div>;
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Eco Hero':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Green Guardian':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Waste Warrior':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Earth Protector':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRankBackground = (rank: number, isCurrentUser: boolean) => {
    if (isCurrentUser) {
      return 'bg-gradient-to-r from-[#11a37f]/10 to-[#159d9d]/10 border-2 border-[#11a37f]/30';
    }
    
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200';
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200';
      case 3:
        return 'bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200';
      default:
        return 'bg-white hover:bg-gray-50 border border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-lg h-full">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Trophy className="h-6 w-6 text-[#11a37f]" />
        Leaderboard
      </h3>
      
      <div className="space-y-3">
        {leaderboard.map((user) => {
          const isCurrentUser = user.id === currentUser.id;
          
          return (
            <div 
              key={user.id}
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${getRankBackground(user.rank, isCurrentUser)}`}
            >
              {/* Rank */}
              <div className="flex-shrink-0">
                {getRankIcon(user.rank)}
              </div>

              {/* Profile Picture */}
              <div className="flex-shrink-0">
                <img 
                  src={user.profilePicture}
                  alt={user.username}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                />
              </div>

              {/* User Info */}
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 truncate text-sm">
                  {user.username}
                  {isCurrentUser && (
                    <span className="text-xs text-[#11a37f] ml-2 font-medium">(You)</span>
                  )}
                </h4>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getBadgeColor(user.badge)} mt-1`}>
                  {user.badge}
                </span>
              </div>

              {/* Tokens */}
              <div className="flex items-center gap-1 text-[#11a37f] font-bold flex-shrink-0">
                <Coins className="h-4 w-4" />
                <span className="text-sm">{user.totalTokens.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Current User Position (if not in top 10) */}
      {!leaderboard.some(user => user.id === currentUser.id) && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#11a37f]/10 to-[#159d9d]/10 rounded-2xl border-2 border-[#11a37f]/30">
            <div className="flex-shrink-0">
              <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-700">
                ?
              </div>
            </div>
            <div className="flex-shrink-0">
              <img 
                src={currentUser.profilePicture}
                alt={currentUser.username}
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 truncate text-sm">
                {currentUser.username} (You)
              </h4>
              <span className="inline-block px-2 py-1 rounded-full text-xs font-medium border bg-purple-100 text-purple-800 border-purple-200 mt-1">
                Earth Protector
              </span>
            </div>
            <div className="flex items-center gap-1 text-[#11a37f] font-bold flex-shrink-0">
              <Coins className="h-4 w-4" />
              <span className="text-sm">{currentUser.totalTokens.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenLeaderboard;