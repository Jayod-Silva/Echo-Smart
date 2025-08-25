import React from 'react';
import { ShoppingCart, Package, Coins, Star, Eye, Store } from 'lucide-react';
import { MarketplaceItem } from '../../lib/supabase';

interface MarketplaceItemCardProps {
  item: MarketplaceItem;
  onRedeem?: (item: MarketplaceItem) => void;
  onQuickView?: (item: MarketplaceItem) => void;
  viewMode?: 'grid' | 'list';
  userBalance?: number;
}

export const MarketplaceItemCard: React.FC<MarketplaceItemCardProps> = ({
  item,
  onRedeem,
  onQuickView,
  viewMode = 'grid',
  userBalance = 0,
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'eco-products':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'tech-accessories':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'apparel':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'office-supplies':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'eco-products': return '🌱';
      case 'tech-accessories': return '📱';
      case 'apparel': return '👕';
      case 'office-supplies': return '📝';
      default: return '🛍️';
    }
  };

  const formatCategoryName = (category: string) => {
    return category.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const canAfford = userBalance >= item.token_price;
  const isOutOfStock = item.stock_quantity <= 0;

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-emerald-200">
        <div className="flex">
          <div className="relative w-48 h-32 flex-shrink-0">
            <img
              src={item.image_url || '/placeholder-image.jpg'}
              alt={item.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400';
              }}
            />
            <div className="absolute top-3 left-3">
              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(item.category)}`}>
                <span>{getCategoryIcon(item.category)}</span>
                {formatCategoryName(item.category)}
              </span>
            </div>
          </div>
          
          <div className="flex-1 p-6 flex items-center justify-between">
            <div className="flex-1 min-w-0 mr-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                {item.title}
              </h3>
              {item.partner && (
                <div className="flex items-center gap-2 mb-2">
                  <Store size={14} className="text-gray-400" />
                  <span className="text-sm text-gray-500">by {item.partner.name}</span>
                </div>
              )}
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {item.description}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Package size={14} />
                  <span>{item.stock_quantity} in stock</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={14} />
                  <span>4.8 rating</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="flex items-center gap-2 mb-2">
                  <Coins size={20} className="text-yellow-500" />
                  <span className="text-2xl font-bold text-gray-900">
                    {item.token_price}
                  </span>
                </div>
                <span className="text-sm text-gray-500">tokens</span>
              </div>
              
              <button
                onClick={() => onRedeem?.(item)}
                disabled={isOutOfStock || !canAfford}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200
                  ${!isOutOfStock && canAfford
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }
                `}
              >
                <ShoppingCart size={18} />
                {isOutOfStock ? 'Out of Stock' : !canAfford ? 'Insufficient Tokens' : 'Redeem Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-emerald-200 hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={item.image_url || '/placeholder-image.jpg'}
          alt={item.title}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=400';
          }}
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${getCategoryColor(item.category)}`}>
            <span>{getCategoryIcon(item.category)}</span>
            {formatCategoryName(item.category)}
          </span>
        </div>
        
        {/* Stock Badge */}
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full border border-gray-200">
            <Package size={12} className="text-gray-600" />
            <span className="text-xs text-gray-600 font-medium">{item.stock_quantity} left</span>
          </div>
        </div>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(item);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-gray-900 font-medium hover:bg-white transition-colors"
          >
            <Eye size={16} />
            Quick View
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
            {item.title}
          </h3>
          {item.partner && (
            <div className="flex items-center gap-2 mb-2">
              <Store size={14} className="text-gray-400" />
              <span className="text-sm text-gray-500">by {item.partner.name}</span>
            </div>
          )}
          <p className="text-gray-600 text-sm line-clamp-3 min-h-[4rem]">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Coins size={20} className="text-yellow-500" />
            <span className="text-2xl font-bold text-gray-900">
              {item.token_price}
            </span>
            <span className="text-sm text-gray-500">tokens</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Star size={14} className="text-yellow-400 fill-current" />
            <span>4.8</span>
          </div>
        </div>

        <button
          onClick={() => onRedeem?.(item)}
          disabled={isOutOfStock || !canAfford}
          className={`
            w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-200
            ${!isOutOfStock && canAfford
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          <ShoppingCart size={18} />
          {isOutOfStock ? 'Out of Stock' : !canAfford ? 'Insufficient Tokens' : 'Redeem Now'}
        </button>
      </div>
    </div>
  );
};