export interface User {
  id: string;
  full_name: string;
  username: string;
  email: string;
  password: string;
  contactNumber: string;
  address: string;
  profilePicture: string;
  totalTokens: number;
  submittedReports: number;
  joinedDate: string;
}


export interface WasteReport {
  id: string;
  title: string;
  waste_type: string;
  location: string;
  district: string;
  latitude: number;
  longitude: number;
  description: string;
  images: string[];
  status: 'pending' | 'approved' | 'completed' | 'rejected' | 'acknowledged' | 'new' | 'in_progress' | 'dispatched' | 'resolved' | 'invalid';
  created_at?: string;
  updated_at?: string;
}

export interface MapPosition {
  lat: number;
  lng: number;
}

export interface LocationInfo {
  address: string;
  district: string;
}


export interface Report {
  id: string;
  title: string;
  type: 'plastic' | 'metal' | 'organic' | 'electronic' | 'hazardous' | 'general';
  location: {
    address: string;
    coordinates: { lat: number; lng: number };
  };
  submissionDate: string;
  tokensEarned: number;
  status: 'pending' | 'approved' | 'completed' | 'rejected' | 'New' | 'Under Review' | 'Acknowledged' | 'Dispatched' | 'Resolved' | 'Invalid' | 'in_progress';
  images: string[];
  description: string;
}


export interface MapPosition {
  lat: number;
  lng: number;
}

export interface LocationInfo {
  address: string;
  district: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'token_earned' | 'report_approved' | 'report_rejected' | 'leaderboard_update' | 'report_submitted' | 'report_status_change' | 'contact_message';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  icon: string;
  created_at?: string;
}


export interface LeaderboardUser {
  id: string;
  username: string;
  totalTokens: number;
  rank: number;
  badge: 'Eco Hero' | 'Green Guardian' | 'Waste Warrior' | 'Earth Protector';
  profilePicture: string;
}

export interface EditProfileData {
  username: string;
  full_name: string;
  email: string;
  password?: string;
  contactNumber: string;
  address: string;
}