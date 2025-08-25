import { supabase } from '../lib/supabase';
import { User, Report, Notification, LeaderboardUser, EditProfileData } from '../types';

export const apiService = {
  async getCurrentUser(): Promise<User> {
    // Check if user is authenticated
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      throw new Error('User not authenticated');
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return {
      id: profile.id,
      full_name: profile.full_name || '',
      username: profile.username || profile.full_name || 'User',
      email: profile.email || session.user.email || '',
      password: '••••••••', // Never return actual password
      contactNumber: profile.contact_number || '',
      address: profile.address || '',
      profilePicture: profile.profile_picture || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      totalTokens: profile.total_tokens || 0,
      submittedReports: profile.submitted_reports || 0,
      joinedDate: profile.created_at || profile.joined_date
    };
  },

  async getUserReports(statusFilter?: string, dateFilter?: string): Promise<Report[]> {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      throw new Error('User not authenticated');
    }

    let query = supabase
      .from('waste_reports')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    // Apply status filter
    if (statusFilter && statusFilter !== 'all') {
      query = query.eq('status', statusFilter);
    }

    // Apply date filter
    if (dateFilter && dateFilter !== 'all') {
      const now = new Date();
      let startDate: Date;

      switch (dateFilter) {
        case 'today':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          break;
        case 'week':
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case 'month':
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
          break;
        default:
          startDate = new Date(0);
      }

      query = query.gte('created_at', startDate.toISOString());
    }

    const { data: reports, error } = await query;

    if (error) {
      throw new Error('Failed to fetch reports');
    }

    return (reports || []).map(report => ({
      id: report.id,
      title: report.title || 'Waste Report',
      type: report.waste_type || 'general',
      location: {
        address: report.location || 'Unknown location',
        coordinates: { 
          lat: report.latitude || 0, 
          lng: report.longitude || 0 
        }
      },
      submissionDate: report.created_at,
      tokensEarned: report.tokens_earned || 0,
      status: report.status || 'pending',
      images: report.images || [],
      description: report.description || ''
    }));
  },

  async getNotifications(): Promise<Notification[]> {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      throw new Error('User not authenticated');
    }

    const { data: notifications, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Failed to fetch notifications:', error);
      return [];
    }

    return (notifications || []).map(notification => ({
      id: notification.id,
      user_id: notification.user_id,
      type: notification.type,
      title: notification.title,
      message: notification.message,
      timestamp: notification.created_at,
      read: notification.read,
      icon: notification.type,
      created_at: notification.created_at || new Date().toISOString()
    }));
  },

  async getLeaderboard(): Promise<LeaderboardUser[]> {
    const { data: profiles, error } = await supabase
      .from('profiles')
      .select(`
        id,
        username,
        full_name,
        total_tokens,
        profile_picture
      `)
      .eq('role', 'user')  
      .order('total_tokens', { ascending: false });

    if (error) throw new Error(error.message);

    console.log('Leaderboard profiles:', profiles);

    const getBadge = (tokens: number): LeaderboardUser['badge'] => {
      if (tokens >= 4000) return 'Eco Hero';
      if (tokens >= 3000) return 'Green Guardian';
      if (tokens >= 2000) return 'Waste Warrior';
      return 'Earth Protector';
    };

    return (profiles || []).map((profile, index) => ({
      id: profile.id,
      username: profile.username || profile.full_name || 'User',
      totalTokens: profile.total_tokens || 0,
      rank: index + 1,
      badge: getBadge(profile.total_tokens || 0),
      profilePicture: profile.profile_picture || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
    }));
  },

  async updateUser(data: EditProfileData): Promise<User> {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error('User not authenticated');
    }

    // If a password is provided, update it in Supabase Auth
    if (data.password) {
      const { error: passError } = await supabase.auth.updateUser({
        password: data.password
      });
      if (passError) {
        throw new Error(`Failed to update password: ${passError.message}`);
      }
    }

    // Update profile table
    const { data: updatedProfile, error } = await supabase
      .from('profiles')
      .update({
        username: data.username,
        full_name: data.full_name,
        email: data.email,
        contact_number: data.contactNumber,
        address: data.address,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id)
      .select()
      .single();

    if (error) {
      throw new Error('Failed to update profile');
    }

    return {
      id: updatedProfile.id,
      username: updatedProfile.username || updatedProfile.full_name,
      full_name: updatedProfile.full_name || '',
      email: updatedProfile.email,
      password: '••••••••',
      contactNumber: updatedProfile.contact_number || '',
      address: updatedProfile.address || '',
      profilePicture: updatedProfile.profile_picture,
      totalTokens: updatedProfile.total_tokens || 0,
      submittedReports: updatedProfile.submitted_reports || 0,
      joinedDate: updatedProfile.created_at || updatedProfile.joined_date
    };
  },

  async updateProfilePicture(file: File): Promise<string> {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      throw new Error('User not authenticated');
    }

    // Upload file to Supabase storage
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}-${Math.random()}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('profile-images')
      .upload(filePath, file);

    if (uploadError) {
      throw new Error('Failed to upload image');
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('profile-images')
      .getPublicUrl(filePath);

    // Update profile with new image URL
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ 
        profile_picture: publicUrl,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id);

    if (updateError) {
      throw new Error('Failed to update profile picture');
    }

    return publicUrl;
  },

  async markNotificationAsRead(notificationId: string): Promise<void> {
    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', notificationId);

    if (error) {
      throw new Error('Failed to mark notification as read');
    }
  },

  async searchReports(searchTerm: string): Promise<Report[]> {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      throw new Error('User not authenticated');
    }

    const { data: reports, error } = await supabase
      .from('waste_reports')
      .select('*')
      .eq('user_id', user.id)
      .or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%,location.ilike.%${searchTerm}%`)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error('Failed to search reports');
    }

    return (reports || []).map(report => ({
      id: report.id,
      title: report.title || 'Waste Report',
      type: report.waste_type || 'general',
      location: {
        address: report.location || 'Unknown location',
        coordinates: { 
          lat: report.latitude || 0, 
          lng: report.longitude || 0 
        }
      },
      submissionDate: report.created_at,
      tokensEarned: report.tokens_earned || 0,
      status: report.status || 'pending',
      images: report.images || [],
      description: report.description || ''
    }));
  }
};