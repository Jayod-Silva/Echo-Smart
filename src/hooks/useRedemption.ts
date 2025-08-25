import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { MarketplaceItem } from '../lib/supabase';

export const useRedemption = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const redeemItem = async (item: MarketplaceItem, userProfile: any) => {
    if (!userProfile) {
      throw new Error('User not authenticated');
    }

    if (userProfile.total_tokens < item.token_price) {
      throw new Error('Insufficient tokens');
    }

    if (item.stock_quantity <= 0) {
      throw new Error('Item out of stock');
    }

    setLoading(true);
    setError(null);

    try {
      // Start a transaction-like operation
      const newTokenBalance = userProfile.total_tokens - item.token_price;
      const newStockQuantity = item.stock_quantity - 1;

      // Update user's token balance
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ total_tokens: newTokenBalance })
        .eq('id', userProfile.id);

      if (profileError) throw profileError;

      // Update item stock quantity
      const { error: itemError } = await supabase
        .from('marketplace_items')
        .update({ 
          stock_quantity: newStockQuantity,
          is_available: newStockQuantity > 0
        })
        .eq('id', item.id);

      if (itemError) throw itemError;

      // Create notification
      const { error: notificationError } = await supabase
        .from('notifications')
        .insert({
          user_id: userProfile.id,
          type: 'redemption',
          title: 'Item Redeemed Successfully!',
          message: `You have successfully redeemed "${item.title}" for ${item.token_price} tokens. Your remaining balance is ${newTokenBalance} tokens.`,
          read: false
        });

      if (notificationError) throw notificationError;

      return {
        success: true,
        newTokenBalance,
        newStockQuantity
      };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Redemption failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { redeemItem, loading, error };
};