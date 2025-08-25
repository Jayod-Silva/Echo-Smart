import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface UserProfile {
  id: string;
  full_name: string | null;
  username: string | null;
  email: string | null;
  total_tokens: number;
  submitted_reports: number;
  profile_picture: string | null;
}

export const useUserProfile = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setProfile(null);
        return;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        throw error;
      }

      setProfile(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const updateTokenBalance = async (newBalance: number) => {
    if (!profile) return false;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ total_tokens: newBalance })
        .eq('id', profile.id);

      if (error) throw error;

      setProfile({ ...profile, total_tokens: newBalance });
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update token balance');
      return false;
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return { profile, loading, error, refetch: fetchProfile, updateTokenBalance };
};