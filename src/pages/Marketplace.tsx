import React, { useState } from 'react';
import { Search, Grid, List, SlidersHorizontal, Package2, Sparkles } from 'lucide-react';
import { useMarketplaceItems, MarketplaceFilters } from '../hooks/useMarketplaceItems';
import { useUserProfile } from '../hooks/useUserProfile';
import { useRedemption } from '../hooks/useRedemption';
import { MarketplaceFiltersComponent as FiltersComponent } from '../components/Marketplace/MarketplaceFilters';
import { MarketplaceItemCard } from '../components/Marketplace/MarketplaceItemCard';
import { LoadingGrid } from '../components/Marketplace/LoadingGrid';
import { TokenBalance } from '../components/Marketplace/TokenBalance';
import { RedemptionModal } from '../components/Marketplace/RedemptionModel';
import { QuickViewModal } from '../components/Marketplace/QuickViewModel';
import { PartnersSection } from '../components/Marketplace/PartnersSection';
import { MarketplaceItem } from '../lib/supabase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const Marketplace: React.FC = () => {
  const [filters, setFilters] = useState<MarketplaceFilters>({
    category: 'all',
    minPrice: 0,
    maxPrice: 0,
    searchQuery: '',
    partnerId: '',
  });
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(null);
  const [quickViewItem, setQuickViewItem] = useState<MarketplaceItem | null>(null);

  const { items, loading, error } = useMarketplaceItems(filters);
  const { profile, loading: profileLoading, updateTokenBalance } = useUserProfile();
  const { redeemItem, loading: redemptionLoading, error: redemptionError } = useRedemption();

  const handleRedeem = (item: MarketplaceItem) => {
    setSelectedItem(item);
  };

  const handleConfirmRedemption = async (item: MarketplaceItem) => {
    if (!profile) return;

    try {
      const result = await redeemItem(item, profile);
      await updateTokenBalance(result.newTokenBalance);
      
      // Note: You might want to trigger a refetch here instead
    } catch (error) {
      console.error('Redemption failed:', error);
    }
  };

  const handleQuickView = (item: MarketplaceItem) => {
    setQuickViewItem(item);
  };
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package2 className="text-red-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Connection Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
    <Navbar />
    
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600" ></div>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center text-white">
            <div className="flex items-center justify-center gap-3 mb-6">
              <h1 className="text-4xl md:text-5xl mt-28 font-bold">Echo Smart Marketplace</h1>
            </div>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Transform your eco-tokens into premium sustainable products and cutting-edge tech accessories
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-emerald-100">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Package2 size={20} />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Sparkles size={20} />
                <span>Token Rewards</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Token Balance */}
        <div className="mb-8">
          <TokenBalance 
            balance={profile?.total_tokens || 0} 
            loading={profileLoading} 
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-8">
              <FiltersComponent
                filters={filters}
                onFiltersChange={setFilters}
                isOpen={filtersOpen}
                onToggle={() => setFiltersOpen(!filtersOpen)}
              />
              
              {/* Partners Section - Below Filters */}
              <div className="mt-8">
                <PartnersSection />
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Mobile Search & Filters Bar */}
            <div className="lg:hidden mb-6">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={filters.searchQuery}
                    onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white shadow-sm"
                  />
                </div>
                <button
                  onClick={() => setFiltersOpen(!filtersOpen)}
                  className="px-4 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
                >
                  <SlidersHorizontal size={20} className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* Mobile Filters */}
            <div className="lg:hidden">
              <FiltersComponent
                filters={filters}
                onFiltersChange={setFilters}
                isOpen={filtersOpen}
                onToggle={() => setFiltersOpen(!filtersOpen)}
              />
              
              {/* Mobile Partners Section */}
              <div className="mt-6">
               <PartnersSection />
              </div>
            </div>

            {/* Results Header */}
            <div id="products-section" className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {loading ? 'Loading products...' : 
                    `${items.length} Products Available`
                  }
                </h2>
                <p className="text-gray-600 mt-1">
                  Discover amazing rewards for your eco-tokens
                </p>
              </div>
              
              <div className="hidden sm:flex items-center gap-2 bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Grid size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>

            {/* Products Grid/List */}
            {loading ? (
              <LoadingGrid />
            ) : items.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package2 className="text-gray-400" size={40} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters to discover more items.</p>
                <button
                  onClick={() => setFilters({ category: 'all', minPrice: 0, maxPrice: 0, searchQuery: '', partnerId: '' })}
                  className="px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className={`
                ${viewMode === 'grid' 
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6' 
                  : 'space-y-4'
                }
              `}>
                {items.map((item) => (
                  <MarketplaceItemCard
                    key={item.id}
                    item={item}
                    onRedeem={handleRedeem}
                    onQuickView={handleQuickView}
                    viewMode={viewMode}
                    userBalance={profile?.total_tokens || 0}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Redemption Modal */}
      <RedemptionModal
        item={selectedItem}
        userBalance={profile?.total_tokens || 0}
        onClose={() => setSelectedItem(null)}
        onConfirm={handleConfirmRedemption}
        loading={redemptionLoading}
      />

      {/* Quick View Modal */}
      {quickViewItem && (
        <QuickViewModal
          item={quickViewItem}
          onClose={() => setQuickViewItem(null)}
          onRedeem={handleRedeem}
          userBalance={profile?.total_tokens || 0}
        />
      )}
      {/* Error Toast */}
      {redemptionError && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {redemptionError}
        </div>
      )}
    </div>
    <Footer />
    </>
  );
};