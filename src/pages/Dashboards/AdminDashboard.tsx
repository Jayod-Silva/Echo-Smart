import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabase'
import { Sidebar } from '../../components/Admin/Sidebar'
import { Header } from '../../components/Admin/Header'
import { StatsCards } from '../../components/Admin/StatsCards'
import { RecentActivity } from '../../components/Admin/RecentActivity'
import { Analytics } from '../../components/Admin/Analytics'
import { ReportsTable } from '../../components/Admin/ReportsTable'
import { VehiclesTable } from '../../components/Admin/VehiclesTables'
import { BranchesTable } from '../../components/Admin/BranchesTable'
import UsersTable from '../../components/Admin/UsersTable'
import { RewardsTable } from '../../components/Admin/RewardsTable'
import { ContactSupport } from '../../components/Admin/ContactSupport'
import { AdminSettings } from '../../components/Admin/AdminSettings'

type DashboardStats = {
  totalReports: number
  resolvedReports: number
  pendingReports: number
  activeUsers: number
  availableVehicles: number
  activeBranches: number
}

type DashboardData = {
  stats: DashboardStats
  reports: any[]
  vehicles: any[]
  branches: any[]
  users: any[]
  activities: any[]
}

function AdminDashboard() {
  const { user, loading } = useAuth()
  const [activeSection, setActiveSection] = useState('dashboard')
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    stats: {
      totalReports: 0,
      resolvedReports: 0,
      pendingReports: 0,
      activeUsers: 0,
      availableVehicles: 0,
      activeBranches: 0
    },
    reports: [],
    vehicles: [],
    branches: [],
    users: [],
    activities: []
  })

  useEffect(() => {
    if (user) {
      loadDashboardData()
      loadRecentActivities()
    }
  }, [user])

  const loadDashboardData = async () => {
    try {
      const { data: reports } = await supabase
        .from('waste_reports')
        .select('*')
        .order('created_at', { ascending: false })

      const { data: vehicles } = await supabase
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false })

      const { data: branches } = await supabase
        .from('branches')
        .select('*')
        .order('created_at', { ascending: false })

      const { data: profiles } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

      const totalReports = reports?.length || 0
      const resolvedReports = reports?.filter(r => r.status === 'Resolved' || r.status === 'completed').length || 0
      const pendingReports = reports?.filter(r => r.status === 'New' || r.status === 'pending' || r.status === 'Under Review').length || 0
      const activeUsers = profiles?.length || 0
      const availableVehicles = vehicles?.filter(v => v.availability === 'available').length || 0
      const activeBranches = branches?.filter(b => b.status === 'active').length || 0

      setDashboardData(prev => ({
        ...prev,
        stats: {
          totalReports,
          resolvedReports,
          pendingReports,
          activeUsers,
          availableVehicles,
          activeBranches
        },
        reports: reports || [],
        vehicles: vehicles || [],
        branches: branches || [],
        users: profiles || []
      }))
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    }
  }

  const loadRecentActivities = async () => {
    try {
      const { data: activities } = await supabase
        .from('activity_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10)

      setDashboardData(prev => ({
        ...prev,
        activities: activities || []
      }))
    } catch (error) {
      console.error('Error loading activities:', error)
    }
  }

  const handleStatusUpdate = async (reportId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('waste_reports')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', reportId)

      if (error) throw error
      
      await supabase.from('activity_logs').insert({
        activity_type: 'status_update',
        entity_type: 'waste_report',
        entity_id: reportId,
        user_id: user?.id,
        description: `Report status updated to ${newStatus}`,
        metadata: { new_status: newStatus }
      })
      
      loadDashboardData()
      loadRecentActivities()
    } catch (error) {
      console.error('Error updating status:', error)
      throw error
    }
  }

  const handleVerifyReport = async (reportId: string) => {
    try {
      const { error } = await supabase
        .from('waste_reports')
        .update({ verified: true, updated_at: new Date().toISOString() })
        .eq('id', reportId)

      if (error) throw error
      
      await supabase.from('activity_logs').insert({
        activity_type: 'verification',
        entity_type: 'waste_report',
        entity_id: reportId,
        user_id: user?.id,
        description: 'Report verified by admin'
      })
      
      loadDashboardData()
      loadRecentActivities()
    } catch (error) {
      console.error('Error verifying report:', error)
      throw error
    }
  }

  const handleAssignToBranch = async (reportId: string) => {
    try {

      await supabase.from('activity_logs').insert({
        activity_type: 'assignment',
        entity_type: 'waste_report',
        entity_id: reportId,
        user_id: user?.id,
        description: 'Report assigned to branch for resolution'
      })
      
      loadDashboardData()
      loadRecentActivities()
    } catch (error) {
      console.error('Error assigning to branch:', error)
      throw error
    }
  }

  const handleRewardTokens = async (reportId: string, userId: string, tokens: number) => {
    try {
      const { error: reportError } = await supabase
        .from('waste_reports')
        .update({ tokens_earned: tokens, updated_at: new Date().toISOString() })
        .eq('id', reportId)

      if (reportError) throw reportError

      const { data: profile } = await supabase
        .from('profiles')
        .select('total_tokens')
        .eq('id', userId)
        .single()

      if (profile) {
        const { error: profileError } = await supabase
          .from('profiles')
          .update({ 
            total_tokens: (profile.total_tokens || 0) + tokens,
            updated_at: new Date().toISOString()
          })
          .eq('id', userId)
        
        if (profileError) throw profileError
      }

      await supabase.from('activity_logs').insert({
        activity_type: 'token_reward',
        entity_type: 'waste_report',
        entity_id: reportId,
        user_id: user?.id,
        description: `${tokens} tokens awarded for report`,
        metadata: { tokens_awarded: tokens, recipient_id: userId }
      })
      
      loadDashboardData()
      loadRecentActivities()
    } catch (error) {
      console.error('Error rewarding tokens:', error)
      throw error
    }
  }

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'dashboard': return 'Dashboard Overview'
      case 'reports': return 'Waste Reports Management'
      case 'vehicles': return 'Vehicles & Teams'
      case 'branches': return 'Branch Management'
      case 'users': return 'User Management'
      case 'rewards': return 'Rewards & Partners'
      case 'analytics': return 'Analytics & Reports'
      case 'support': return 'Contact Support'
      case 'settings': return 'Admin Settings'
      default: return 'Dashboard'
    }
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <StatsCards stats={dashboardData.stats} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentActivity activities={dashboardData.activities} />
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setActiveSection('reports')}
                    className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left"
                  >
                    <div className="font-medium text-green-900">Review Reports</div>
                    <div className="text-sm text-green-600">{dashboardData.stats.pendingReports} pending</div>
                  </button>
                  <button 
                    onClick={() => setActiveSection('vehicles')}
                    className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left"
                  >
                    <div className="font-medium text-blue-900">Manage Fleet</div>
                    <div className="text-sm text-blue-600">{dashboardData.stats.availableVehicles} available</div>
                  </button>
                  <button 
                    onClick={() => setActiveSection('branches')}
                    className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left"
                  >
                    <div className="font-medium text-purple-900">Branch Status</div>
                    <div className="text-sm text-purple-600">{dashboardData.stats.activeBranches} active</div>
                  </button>
                  <button 
                    onClick={() => setActiveSection('users')}
                    className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors text-left"
                  >
                    <div className="font-medium text-orange-900">User Activity</div>
                    <div className="text-sm text-orange-600">{dashboardData.stats.activeUsers} users</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      case 'reports':
        return (
          <ReportsTable
            reports={dashboardData.reports}
            branches={dashboardData.branches}
            onStatusUpdate={handleStatusUpdate}
            onVerifyReport={handleVerifyReport}
            onAssignToBranch={handleAssignToBranch}
            onRewardTokens={handleRewardTokens}
            onViewReport={(id) => console.log('View report:', id)}
            adminId={user?.id}
          />
        )
      case 'vehicles':
        return (
          <VehiclesTable
            vehicles={dashboardData.vehicles}
            onRefresh={loadDashboardData}
          />
        )
      case 'branches':
        return (
          <BranchesTable
            branches={dashboardData.branches}
            onRefresh={loadDashboardData}
          />
        )
      case 'users':
        return (
          <UsersTable
            users={dashboardData.users}
            onSuspendUser={(userId, reason, duration) => {
              console.log('Suspend user:', userId, reason, duration)
            }}
            onRevokeTokens={(userId, tokens, reason) => {
              console.log('Revoke tokens:', userId, tokens, reason)
            }}
            onRefresh={loadDashboardData}
          />
        )
      case 'rewards':
        return <RewardsTable />
      case 'analytics':
        return <Analytics />
      case 'support':
        return <ContactSupport />
      case 'settings':
        return <AdminSettings />
      default:
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Coming Soon</h3>
            <p className="text-gray-500">This section is under development.</p>
          </div>
        )
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onSignOut={() => {
          supabase.auth.signOut()
        }}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={getSectionTitle()} />
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard