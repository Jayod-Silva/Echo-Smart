import React from 'react';
import { X, Coins, Package, Store, Star, ShoppingCart, Eye, ExternalLink } from 'lucide-react';
import { MarketplaceItem } from '../../lib/supabase';

interface QuickViewModalProps {
  item: MarketplaceItem;
  onClose: () => void;
  onRedeem: (item: MarketplaceItem) => void;
  userBalance: number;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  item,
  onClose,
  onRedeem,
  userBalance
}) => {
  const canAfford = userBalance >= item.token_price;
  const isOutOfStock = item.stock_quantity <= 0;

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <Eye size={20} className="text-emerald-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Quick View</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="grid md:grid-cols-2 gap-6 p-6">
            {/* Image Section */}
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img
                  src={item.image_url || 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=600'}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=600';
                  }}
                />
              </div>
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border backdrop-blur-sm ${getCategoryColor(item.category)}`}>
                  <span>{getCategoryIcon(item.category)}</span>
                  {formatCategoryName(item.category)}
                </span>
              </div>

              {/* Stock Badge */}
              <div className="absolute top-4 right-4">
                <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200">
                  <Package size={14} className="text-gray-600" />
                  <span className="text-sm text-gray-600 font-medium">{item.stock_quantity} left</span>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h1>
                
                {item.partner && (
                  <div className="flex items-center gap-2 mb-3">
                    <Store size={16} className="text-gray-400" />
                    <span className="text-gray-600">by {item.partner.name}</span>
                    {item.partner.website_url && (
                      <a
                        href={item.partner.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-600 hover:text-emerald-700"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-400 fill-current" />
                    <span className="text-gray-600">4.8 (124 reviews)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Package size={16} className="text-gray-400" />
                    <span className="text-gray-600">{item.stock_quantity} in stock</span>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed">{item.description}</p>
              </div>

              {/* Price Section */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Token Price</span>
                  <div className="flex items-center gap-2">
                    <Coins size={20} className="text-yellow-500" />
                    <span className="text-2xl font-bold text-gray-900">{item.token_price}</span>
                    <span className="text-gray-600">tokens</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Your Balance</span>
                  <span className={`font-medium ${canAfford ? 'text-emerald-600' : 'text-red-500'}`}>
                    {userBalance} tokens
                  </span>
                </div>
              </div>

              {/* Product Features */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">Product Features</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                    High-quality materials and construction
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                    Eco-friendly and sustainable design
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                    Fast and reliable delivery
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                    30-day satisfaction guarantee
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-3 p-6 border-t border-gray-100 bg-gray-50">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 text-gray-700 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
          <button
            onClick={() => {
              onRedeem(item);
              onClose();
            }}
            disabled={isOutOfStock || !canAfford}
            className={`
              flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-200
              ${!isOutOfStock && canAfford
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl'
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
  );
};