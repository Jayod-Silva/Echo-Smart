import { useState, useEffect } from 'react';
import { supabase, MarketplaceItem } from '../lib/supabase';

export interface MarketplaceFilters {
  category: string;
  minPrice: number;
  maxPrice: number;
  searchQuery: string;
  partnerId: string;
}

export const useMarketplaceItems = (filters: MarketplaceFilters) => {
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError(null);

        let query = supabase
          .from('marketplace_items')
          .select(`
            *,
            partner:redemption_partners(*)
          `)
          .eq('is_available', true)
          .order('created_at', { ascending: false });

        // Apply category filter
        if (filters.category && filters.category !== 'all') {
          query = query.eq('category', filters.category);
        }

        // Apply price range filter
        if (filters.minPrice > 0) {
          query = query.gte('token_price', filters.minPrice);
        }
        if (filters.maxPrice > 0) {
          query = query.lte('token_price', filters.maxPrice);
        }

        // Apply partner filter
        if (filters.partnerId) {
          query = query.eq('partner_id', filters.partnerId);
        }
        const { data, error } = await query;

        if (error) {
          throw error;
        }

        let filteredItems = data || [];

        // Apply search filter
        if (filters.searchQuery) {
          filteredItems = filteredItems.filter(item =>
            item.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
            item.description?.toLowerCase().includes(filters.searchQuery.toLowerCase())
          );
        }

        setItems(filteredItems);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [filters]);

  return { items, loading, error };
};