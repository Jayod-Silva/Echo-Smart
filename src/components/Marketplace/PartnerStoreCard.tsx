import React from 'react';
import { Store, Star, Mail } from 'lucide-react';
import { RedemptionPartner } from '../../lib/supabase';

interface PartnerStoreCardProps {
  partner: RedemptionPartner;
}

export const PartnerStoreCard: React.FC<PartnerStoreCardProps> = ({ partner }) => {
  return (
    <div className="group border border-gray-100 rounded-xl p-3 hover:border-emerald-200 hover:shadow-md transition-all duration-200">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
          {partner.logo_url ? (
            <img
              src={partner.logo_url}
              alt={`${partner.name} logo`}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = `<div class="text-gray-400"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9,22 9,12 15,12 15,22"></polyline></svg></div>`;
              }}
            />
          ) : (
            <Store className="text-gray-400" size={16} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm truncate">
            {partner.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Star size={12} className="text-yellow-400 fill-current" />
              <span className="text-xs text-gray-500">4.8</span>
            </div>
            <span className="text-xs text-gray-300">•</span>
            <span className="text-xs text-gray-500">Verified Partner</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-600 mb-2 line-clamp-2">
        {partner.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-500">
          <span>Verified Partner</span>
        </div>
        
        <div>
          {partner.contact_email && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.location.href = `mailto:${partner.contact_email}`;
              }}
              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              title="Contact store"
            >
              <Mail size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};