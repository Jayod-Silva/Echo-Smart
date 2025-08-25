import React, { useState } from 'react';
import { X, Coins, Package, AlertCircle, CheckCircle, Loader, Store } from 'lucide-react';
import { MarketplaceItem } from '../../lib/supabase';

interface RedemptionModalProps {
  item: MarketplaceItem | null;
  userBalance: number;
  onClose: () => void;
  onConfirm: (item: MarketplaceItem) => Promise<void>;
  loading: boolean;
}

export const RedemptionModal: React.FC<RedemptionModalProps> = ({
  item,
  userBalance,
  onClose,
  onConfirm,
  loading
}) => {
  const [confirmed, setConfirmed] = useState(false);

  if (!item) return null;

  const canAfford = userBalance >= item.token_price;
  const remainingBalance = userBalance - item.token_price;

  const handleConfirm = async () => {
    if (!canAfford) return;
    
    try {
      await onConfirm(item);
      setConfirmed(true);
      setTimeout(() => {
        onClose();
        setConfirmed(false);
      }, 2000);
    } catch (error) {
      // Error handling is done in the parent component
    }
  };

  if (confirmed) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-emerald-600" size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Redemption Successful!</h3>
          <p className="text-gray-600 mb-4">
            You have successfully redeemed <strong>{item.title}</strong>
          </p>
          <div className="bg-emerald-50 rounded-lg p-4">
            <div className="flex items-center justify-center gap-2 text-emerald-700">
              <Coins size={20} />
              <span className="font-semibold">New Balance: {remainingBalance} tokens</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Confirm Redemption</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Item Preview */}
          <div className="flex gap-4 mb-6">
            <img
              src={item.image_url || 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400'}
              alt={item.title}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              {item.partner && (
                <div className="flex items-center gap-1 mb-1">
                  <Store size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-500">by {item.partner.name}</span>
                </div>
              )}
              <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
              <div className="flex items-center gap-1 mt-2">
                <Package size={14} className="text-gray-400" />
                <span className="text-sm text-gray-500">{item.stock_quantity} in stock</span>
              </div>
            </div>
          </div>

          {/* Token Information */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Item Price</span>
              <div className="flex items-center gap-1">
                <Coins size={16} className="text-yellow-500" />
                <span className="font-semibold">{item.token_price} tokens</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Your Balance</span>
              <div className="flex items-center gap-1">
                <Coins size={16} className="text-yellow-500" />
                <span className="font-semibold">{userBalance} tokens</span>
              </div>
            </div>

            <div className={`flex items-center justify-between p-4 rounded-lg ${
              canAfford ? 'bg-emerald-50' : 'bg-red-50'
            }`}>
              <span className="text-gray-700">After Redemption</span>
              <div className="flex items-center gap-1">
                <Coins size={16} className={canAfford ? 'text-emerald-600' : 'text-red-500'} />
                <span className={`font-semibold ${canAfford ? 'text-emerald-600' : 'text-red-500'}`}>
                  {remainingBalance} tokens
                </span>
              </div>
            </div>
          </div>

          {/* Warning/Error Messages */}
          {!canAfford && (
            <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
              <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
              <div>
                <p className="text-red-700 font-medium">Insufficient Tokens</p>
                <p className="text-red-600 text-sm">
                  You need {item.token_price - userBalance} more tokens to redeem this item.
                </p>
              </div>
            </div>
          )}

          {item.stock_quantity <= 0 && (
            <div className="flex items-center gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg mb-6">
              <AlertCircle className="text-orange-500 flex-shrink-0" size={20} />
              <div>
                <p className="text-orange-700 font-medium">Out of Stock</p>
                <p className="text-orange-600 text-sm">This item is currently unavailable.</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 text-gray-700 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!canAfford || item.stock_quantity <= 0 || loading}
            className={`
              flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-200
              ${canAfford && item.stock_quantity > 0 && !loading
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {loading ? (
              <>
                <Loader size={18} className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Coins size={18} />
                Redeem Now
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};