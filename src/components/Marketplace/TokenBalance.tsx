import React from 'react';
import { Coins, Wallet, TrendingUp } from 'lucide-react';

interface TokenBalanceProps {
  balance: number;
  loading?: boolean;
}

export const TokenBalance: React.FC<TokenBalanceProps> = ({ balance, loading }) => {
  if (loading) {
    return (
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white animate-pulse">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Wallet size={24} />
            </div>
            <div>
              <div className="h-4 bg-white/20 rounded w-24 mb-2"></div>
              <div className="h-6 bg-white/20 rounded w-16"></div>
            </div>
          </div>
          <div className="text-right">
            <div className="h-8 bg-white/20 rounded w-20"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-emerald-100 text-sm font-medium">Your Token Balance</p>
            <div className="flex items-center gap-2">
              <Coins size={20} className="text-yellow-300" />
              <span className="text-2xl font-bold">{balance.toLocaleString()}</span>
              <span className="text-emerald-100 text-sm">tokens</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-emerald-100 text-sm mb-1">
            <TrendingUp size={14} />
            <span>Available</span>
          </div>
          <div className="text-xs text-emerald-200">
            Earn more by reporting waste
          </div>
        </div>
      </div>
    </div>
  );
};