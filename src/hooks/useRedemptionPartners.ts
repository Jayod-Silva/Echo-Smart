import { useState, useEffect } from 'react';
import { supabase, RedemptionPartner } from '../lib/supabase';

export const useRedemptionPartners = () => {
  const [partners, setPartners] = useState<RedemptionPartner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
          .from('redemption_partners')
          .select('*')
          .eq('is_active', true)
          .order('name');

        if (error) {
          throw error;
        }

        setPartners(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch partners');
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  return { partners, loading, error };
};