import { supabase } from '../lib/supabase';
import { WasteReport } from '../types';
import { createNotification } from '../services/notifiacationService';

export const createReport = async (report: Omit<WasteReport, 'id' | 'created_at' | 'updated_at' | 'user_id' | 'tokens_earned' | 'verified'>): Promise<WasteReport> => {
  // Get current user (assuming user is already authenticated)
  const { data: { user } } = await supabase.auth.getUser();

  // Create report with user_id and default values for new columns
  const reportData = {
    ...report,
    user_id: user?.id || null,
    title: report.title || 'Waste Report',
    tokens_earned: 0,
    verified: false,
  };

  const { data, error } = await supabase
    .from('waste_reports')
    .insert([reportData])
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create report: ${error.message}`);
  }

  // Create notification for the user
  if (user?.id) {
    try {
      await createNotification({
        user_id: user.id,
        type: 'report_submitted',
        title: 'Report Submitted Successfully',
        message: `Your waste report "${data.title}" has been submitted and is now pending review. You'll be notified when the status changes.`,
        timestamp: new Date().toISOString(), // ✅ Add timestamp
        icon: 'report_submitted',
      });
    } catch (notificationError) {
      // Log the error but don't fail the report creation
      console.error('Failed to create notification:', notificationError);
    }
  }
  return data;
};

export const getAllReports = async (): Promise<WasteReport[]> => {
  const { data, error } = await supabase
    .from('waste_reports')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch reports: ${error.message}`);
  }

  return data || [];
};

export const uploadImage = async (file: File): Promise<string> => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
  const filePath = `waste-images/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('waste-reports')
    .upload(filePath, file);

  if (uploadError) {
    throw new Error(`Failed to upload image: ${uploadError.message}`);
  }

  const { data } = supabase.storage
    .from('waste-reports')
    .getPublicUrl(filePath);

  return data.publicUrl;
};