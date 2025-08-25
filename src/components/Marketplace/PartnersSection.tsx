import React from 'react';
import { Store, Users, Package } from 'lucide-react';
import { useRedemptionPartners } from '../../hooks/useRedemptionPartners';
import { PartnerStoreCard } from '../Marketplace/PartnerStoreCard';

export const PartnersSection: React.FC = () => {
  const { partners, loading, error } = useRedemptionPartners();

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Store className="text-red-600" size={32} />
        </div>
        <p className="text-red-600">Failed to load partners</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-100 rounded-lg">
            <Store size={20} className="text-emerald-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Partner Stores</h2>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Discover products from our trusted partners
        </p>
      </div>

      <div className="p-6">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="border border-gray-100 rounded-xl p-3 animate-pulse">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg" />
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded mb-1" />
                    <div className="h-3 bg-gray-100 rounded w-2/3" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="h-3 bg-gray-100 rounded w-16" />
                  <div className="h-8 bg-gray-200 rounded-lg w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-h-80 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {partners.map((partner) => {
              return (
                <PartnerStoreCard 
                  key={partner.id} 
                  partner={partner} 
                />
              );
            })}
          </div>
        )}

        {/* Partner Stats */}
        <div className="border-t border-gray-100 pt-4 mt-6">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Users size={14} />
              <span>{partners.length} Partners</span>
            </div>
            <div className="flex items-center gap-1">
              <Package size={14} />
              <span>Verified Stores</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};