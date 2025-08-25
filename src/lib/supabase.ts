import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);


export type MarketplaceItem = {
  partner: any;
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  token_price: number;
  category: string;
  stock_quantity: number;
  is_available: boolean;
  created_at: string;
  updated_at: string;
};

export type UserProfile = {
  id: string;
  full_name: string | null;
  username: string | null;
  email: string | null;
  contact_number: string | null;
  address: string | null;
  profile_picture: string | null;
  total_tokens: number;
  submitted_reports: number;
  joined_date: string;
  created_at: string;
  updated_at: string;
};

export type Notification = {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
  icon: string;
  timestamp?: string;
};

export type RedemptionPartner = {
  id: string;
  name: string;
  description: string | null;
  logo_url: string | null;
  website_url: string | null;
  contact_email: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};



export type Database = {
  public: {
    Tables: {
      waste_reports: {
        Row: {
          id: string
          created_at: string
          updated_at: string
          waste_type: string
          location: string
          district: string
          latitude: number
          longitude: number
          description: string
          images: string[]
          status: string
          user_id: string
          title: string
          tokens_earned: number
          verified: boolean
          photo_count: number
          estimated_time: string
          waste_category: string
          priority: string
        }
        Insert: {
          id?: string
          created_at?: string
          updated_at?: string
          waste_type: string
          location: string
          district?: string
          latitude: number
          longitude: number
          description?: string
          images?: string[]
          status?: string
          user_id?: string
          title?: string
          tokens_earned?: number
          verified?: boolean
          photo_count?: number
          estimated_time?: string
          waste_category?: string
          priority?: string
        }
        Update: {
          id?: string
          created_at?: string
          updated_at?: string
          waste_type?: string
          location?: string
          district?: string
          latitude?: number
          longitude?: number
          description?: string
          images?: string[]
          status?: string
          user_id?: string
          title?: string
          tokens_earned?: number
          verified?: boolean
          photo_count?: number
          estimated_time?: string
          waste_category?: string
          priority?: string
        }
      }
      profiles: {
        Row: {
          id: string
          full_name: string
          username: string
          email: string
          contact_number: string
          address: string
          profile_picture: string
          total_tokens: number
          submitted_reports: number
          joined_date: string
          created_at: string
          updated_at: string
        }
      }
      vehicles: {
        Row: {
          id: string
          vehicle_id: string
          type: string
          capacity: string
          status: string
          availability: string
          current_location: string
          fuel_level: number
          last_maintenance: string
          next_maintenance: string
          total_jobs: number
          created_at: string
          updated_at: string
        }
      }
      teams: {
        Row: {
          id: string
          team_id: string
          name: string
          leader: string
          members: number
          status: string
          current_location: string
          shift: string
          specializations: string[]
          created_at: string
          updated_at: string
        }
      }
      branches: {
        Row: {
          id: string
          branch_id: string
          name: string
          district: string
          address: string
          phone: string
          manager: string
          status: string
          capacity: number
          current_vehicles: number
          staff_count: number
          operating_hours: string
          services: string[]
          coverage_area: string
          monthly_collections: number
          created_at: string
          updated_at: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: string
          title: string
          message: string
          read: boolean
          created_at: string
        }
      }
      marketplace_items: {
        Row: {
          id: string
          title: string
          description: string
          image_url: string
          token_price: number
          category: string
          stock_quantity: number
          is_available: boolean
          created_at: string
          updated_at: string
          partner_id: string
        }
      }
      redemption_partners: {
        Row: {
          id: string
          name: string
          description: string
          logo_url: string
          website_url: string
          contact_email: string
          is_active: boolean
          created_at: string
          updated_at: string
        }
      }
      report_assignments: {
        Row: {
          id: string
          report_id: string
          vehicle_id: string
          team_id: string
          branch_id: string
          assigned_at: string
          assigned_by: string
          estimated_completion: string
          actual_completion: string
          status: string
          notes: string
          created_at: string
          updated_at: string
        }
      }
      vehicle_assignments: {
        Row: {
          id: string
          vehicle_id: string
          team_id: string
          branch_id: string
          assigned_at: string
          assigned_by: string
          status: string
          created_at: string
        }
      }
      activity_logs: {
        Row: {
          id: string
          activity_type: string
          entity_type: string
          entity_id: string
          user_id: string
          description: string
          metadata: any
          created_at: string
        }
      }
    }
  }
}

export interface BranchAssignment {
  id: string
  report_id?: string
  branch_id?: string
  assigned_at: string
  assigned_by?: string
  status: 'pending_assignment' | 'assigned' | 'in_progress' | 'completed' | 'verified'
  notes: string
  created_at: string
  updated_at: string
  description: string
  district: string
  location: string
  waste_type: string
  images: string[]
  priority: 'low' | 'medium' | 'high'
  manager_name?: string
  assigned_worker?: string
  assigned_vehicle?: string
  completed_at?: string
  verified_at?: string
  verified_by?: string
  assigned_worker_id?: string
}

export interface Worker {
  id: string
  name: string
  email: string
  phone?: string
  role: string
  status: string
  branch_id?: string
  created_at: string
  updated_at: string
}

export interface Vehicle {
  id: string
  vehicle_id: string
  type: string
  capacity?: string
  status: 'active' | 'maintenance' | 'inactive'
  availability: 'available' | 'on_route' | 'maintenance'
  current_location?: string
  fuel_level?: number
  last_maintenance?: string
  next_maintenance?: string
  total_jobs?: number
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  title: string
  description?: string
  worker_id?: string
  assigned_by?: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  due_date?: string
  created_at: string
  updated_at: string
  assigned_vehicle_id?: string
  task_date?: string
}

export interface Branch {
  id: string
  branch_id: string
  name: string
  district: string
  address?: string
  phone?: string
  manager?: string
  status: 'active' | 'inactive' | 'under_renovation'
  capacity?: number
  current_vehicles?: number
  staff_count?: number
  operating_hours?: string
  services?: string[]
  coverage_area?: string
  monthly_collections?: number
  created_at: string
  updated_at: string
}

export interface WasteReport {
  id: string
  created_at: string
  updated_at: string
  waste_type: string
  location: string
  district?: string
  latitude: number
  longitude: number
  description?: string
  images?: string[]
  status?: string
  user_id?: string
  title?: string
  tokens_earned?: number
  verified?: boolean
}

export interface NotificationRow {
  id: string
  user_id?: string
  type: string
  title: string
  message: string
  read?: boolean
  created_at: string
  icon?: string
  timestamp: string
}

// Mock data
const mockBranchAssignments: BranchAssignment[] = [
  {
    id: '1',
    report_id: 'report-1',
    branch_id: 'branch-1',
    assigned_at: '2024-01-20T08:00:00Z',
    assigned_by: 'Admin System',
    status: 'pending_assignment',
    notes: '',
    created_at: '2024-01-20T08:00:00Z',
    updated_at: '2024-01-20T08:00:00Z',
    description: 'Large plastic waste accumulation near main road',
    district: 'Colombo',
    location: 'Kaduwela, Colombo District, Western Province, Sri Lanka',
    waste_type: 'plastic',
    images: [
      'https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg',
      'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg'
    ],
    priority: 'high',
    manager_name: undefined,
    assigned_worker: undefined,
    assigned_vehicle: undefined,
    completed_at: undefined,
    verified_at: undefined,
    verified_by: undefined,
    assigned_worker_id: undefined
  },
  {
    id: '2',
    report_id: 'report-2',
    branch_id: 'branch-1',
    assigned_at: '2024-01-19T10:00:00Z',
    assigned_by: 'Admin System',
    status: 'in_progress',
    notes: 'Worker assigned and en route',
    created_at: '2024-01-19T10:00:00Z',
    updated_at: '2024-01-20T09:00:00Z',
    description: 'Paper waste overflow in commercial area',
    district: 'Colombo',
    location: 'Maharagama, Colombo District, Western Province, Sri Lanka',
    waste_type: 'paper',
    images: [
      'https://images.pexels.com/photos/1870163/pexels-photo-1870163.jpeg'
    ],
    priority: 'medium',
    manager_name: undefined,
    assigned_worker: 'John Collector',
    assigned_vehicle: 'WM-001',
    completed_at: undefined,
    verified_at: undefined,
    verified_by: undefined,
    assigned_worker_id: 'worker-1'
  }
];

const mockWorkers: Worker[] = [
  {
    id: 'worker-1',
    name: 'John Collector',
    email: 'john.collector@demo.com',
    phone: '+94712345678',
    role: 'collector',
    status: 'busy',
    branch_id: 'branch-1',
    created_at: '2024-01-15T08:00:00Z',
    updated_at: '2024-01-20T09:00:00Z'
  },
  {
    id: 'worker-2',
    name: 'Mike Driver',
    email: 'mike.driver@demo.com',
    phone: '+94712345679',
    role: 'driver',
    status: 'active',
    branch_id: 'branch-1',
    created_at: '2024-01-16T08:00:00Z',
    updated_at: '2024-01-16T08:00:00Z'
  },
  {
    id: 'worker-3',
    name: 'Sarah Supervisor',
    email: 'sarah.supervisor@demo.com',
    phone: '+94712345680',
    role: 'supervisor',
    status: 'active',
    branch_id: 'branch-1',
    created_at: '2024-01-17T08:00:00Z',
    updated_at: '2024-01-17T08:00:00Z'
  }
];

const mockVehicles: Vehicle[] = [
  {
    id: 'vehicle-1',
    vehicle_id: 'WM-001',
    type: 'Garbage Truck',
    capacity: '10 tons',
    status: 'active',
    availability: 'on_route',
    current_location: 'Maharagama',
    fuel_level: 85,
    last_maintenance: '2024-01-10T08:00:00Z',
    next_maintenance: '2024-02-10T08:00:00Z',
    total_jobs: 45,
    created_at: '2024-01-10T08:00:00Z',
    updated_at: '2024-01-20T09:00:00Z'
  },
  {
    id: 'vehicle-2',
    vehicle_id: 'WM-002',
    type: 'Compactor Truck',
    capacity: '15 tons',
    status: 'active',
    availability: 'available',
    current_location: 'Colombo Central',
    fuel_level: 92,
    last_maintenance: '2024-01-11T08:00:00Z',
    next_maintenance: '2024-02-11T08:00:00Z',
    total_jobs: 32,
    created_at: '2024-01-11T08:00:00Z',
    updated_at: '2024-01-11T08:00:00Z'
  }
];

const mockTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Morning Collection Route A',
    description: 'Collect waste from residential areas in Zone A',
    worker_id: 'worker-1',
    assigned_by: 'Branch Manager',
    status: 'in_progress',
    priority: 'medium',
    due_date: '2024-01-20T18:00:00Z',
    created_at: '2024-01-20T06:00:00Z',
    updated_at: '2024-01-20T08:00:00Z',
    assigned_vehicle_id: 'vehicle-1',
    task_date: '2024-01-20'
  },
  {
    id: 'task-2',
    title: 'Emergency Cleanup',
    description: 'Urgent cleanup required at main street',
    worker_id: 'worker-2',
    assigned_by: 'Branch Manager',
    status: 'pending',
    priority: 'urgent',
    due_date: '2024-01-21T12:00:00Z',
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z',
    assigned_vehicle_id: 'vehicle-2',
    task_date: '2024-01-21'
  }
];

const mockWasteReports: WasteReport[] = [
  {
    id: 'report-1',
    created_at: '2024-01-20T08:00:00Z',
    updated_at: '2024-01-20T08:00:00Z',
    waste_type: 'plastic',
    location: 'Kaduwela, Colombo',
    district: 'Colombo',
    latitude: 6.9271,
    longitude: 79.8612,
    description: 'Large plastic waste accumulation',
    images: ['https://images.pexels.com/photos/2827392/pexels-photo-2827392.jpeg'],
    status: 'pending',
    user_id: 'user-1',
    title: 'Plastic Waste Report',
    tokens_earned: 0,
    verified: false
  }
];

const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    user_id: 'branch-manager-1',
    type: 'assignment',
    title: 'New Assignment',
    message: 'You have a new waste collection assignment in Kaduwela',
    read: false,
    created_at: '2024-01-20T08:00:00Z',
    icon: 'bell',
    timestamp: '2024-01-20T08:00:00Z'
  }
];
// API Functions
export const fetchBranchAssignments = async (): Promise<BranchAssignment[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...mockBranchAssignments];
}

export const fetchWorkers = async (): Promise<Worker[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return [...mockWorkers];
}

export const fetchVehicles = async (): Promise<Vehicle[]> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  return [...mockVehicles];
}

export const fetchTasks = async (): Promise<Task[]> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return [...mockTasks];
}

export const fetchBranches = async (): Promise<Branch[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return [];
}

export const fetchWasteReports = async (): Promise<WasteReport[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return [...mockWasteReports];
}

export const fetchNotifications = async (_userId?: string): Promise<Notification[]> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  return [...mockNotifications];
}

// CRUD Operations
export const updateBranchAssignment = async (id: string, updates: Partial<BranchAssignment>): Promise<BranchAssignment | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const index = mockBranchAssignments.findIndex(a => a.id === id);
  if (index !== -1) {
    mockBranchAssignments[index] = { 
      ...mockBranchAssignments[index], 
      ...updates, 
      updated_at: new Date().toISOString() 
    };
    return mockBranchAssignments[index];
  }
  return null;
}

export const addWorker = async (worker: Omit<Worker, 'id' | 'created_at' | 'updated_at'>): Promise<Worker | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const newWorker: Worker = {
    ...worker,
    id: `worker-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  mockWorkers.push(newWorker);
  return newWorker;
}

export const updateWorker = async (id: string, updates: Partial<Worker>): Promise<Worker | null> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  const index = mockWorkers.findIndex(w => w.id === id);
  if (index !== -1) {
    mockWorkers[index] = { 
      ...mockWorkers[index], 
      ...updates, 
      updated_at: new Date().toISOString() 
    };
    return mockWorkers[index];
  }
  return null;
}

export const deleteWorker = async (id: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  const index = mockWorkers.findIndex(w => w.id === id);
  if (index !== -1) {
    mockWorkers.splice(index, 1);
  }
}

export const addTask = async (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>): Promise<Task | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const newTask: Task = {
    ...task,
    id: `task-${Date.now()}`,
    status: 'pending',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  mockTasks.push(newTask);
  return newTask;
}

export const updateTask = async (id: string, updates: Partial<Task>): Promise<Task | null> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  const index = mockTasks.findIndex(t => t.id === id);
  if (index !== -1) {
    mockTasks[index] = { 
      ...mockTasks[index], 
      ...updates, 
      updated_at: new Date().toISOString() 
    };
    return mockTasks[index];
  }
  return null;
}

export const deleteTask = async (id: string): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  const index = mockTasks.findIndex(t => t.id === id);
  if (index !== -1) {
    mockTasks.splice(index, 1);
  }
}