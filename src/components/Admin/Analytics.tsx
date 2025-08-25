import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, TrendingDown, Users, FileText, Award } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6']

export function Analytics() {
  type AnalyticsData = {
    monthlyReports: { month: string; reports: number }[];
    districtData: { district: string; count: number }[];
    wasteTypeData: { name: string; value: number }[];
    userGrowth: { month: string; users: number }[];
    kpis: {
      totalReports: number;
      resolutionRate: number;
      avgResolutionTime: number;
      activeUsers: number;
      totalTokensAwarded: number;
    };
  };

  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    monthlyReports: [],
    districtData: [],
    wasteTypeData: [],
    userGrowth: [],
    kpis: {
      totalReports: 0,
      resolutionRate: 0,
      avgResolutionTime: 0,
      activeUsers: 0,
      totalTokensAwarded: 0
    }
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAnalyticsData()
  }, [])

  const loadAnalyticsData = async () => {
    try {
      // Load reports for analytics
      const { data: reports } = await supabase
        .from('waste_reports')
        .select('*')

      // Load users
      const { data: users } = await supabase
        .from('profiles')
        .select('*')

      if (reports && users) {
        // Process monthly reports data
        const monthlyData = processMonthlyReports(reports)
        
        // Process district data
        const districtData = processDistrictData(reports)
        
        // Process waste type data
        const wasteTypeData = processWasteTypeData(reports)
        
        // Process user growth
        const userGrowthData = processUserGrowth(users)
        
        // Calculate KPIs
        const kpis = calculateKPIs(reports, users)

        setAnalyticsData({
          monthlyReports: monthlyData,
          districtData,
          wasteTypeData,
          userGrowth: userGrowthData,
          kpis
        })
      }
    } catch (error) {
      console.error('Error loading analytics data:', error)
    } finally {
      setLoading(false)
    }
  }

  const processMonthlyReports = (reports: any[]) => {
    const monthlyData: { [key: string]: number } = {}
    
    reports.forEach(report => {
      const month = new Date(report.created_at).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short' 
      })
      monthlyData[month] = (monthlyData[month] || 0) + 1
    })

    return Object.entries(monthlyData).map(([month, count]) => ({
      month,
      reports: count
    })).slice(-6) // Last 6 months
  }

  const processDistrictData = (reports: any[]) => {
    const districtData: { [key: string]: number } = {}
    
    reports.forEach(report => {
      if (report.district) {
        districtData[report.district] = (districtData[report.district] || 0) + 1
      }
    })

    return Object.entries(districtData)
      .map(([district, count]) => ({ district, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10) // Top 10 districts
  }

  const processWasteTypeData = (reports: any[]) => {
    const wasteTypeData: { [key: string]: number } = {}
    
    reports.forEach(report => {
      if (report.waste_type) {
        wasteTypeData[report.waste_type] = (wasteTypeData[report.waste_type] || 0) + 1
      }
    })

    return Object.entries(wasteTypeData).map(([type, count]) => ({
      name: type,
      value: count
    }))
  }

  const processUserGrowth = (users: any[]) => {
    const monthlyUsers: { [key: string]: number } = {}
    
    users.forEach(user => {
      const month = new Date(user.created_at).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short' 
      })
      monthlyUsers[month] = (monthlyUsers[month] || 0) + 1
    })

    return Object.entries(monthlyUsers).map(([month, users]) => ({
      month,
      users
    })).slice(-6) // Last 6 months
  }

  const calculateKPIs = (reports: any[], users: any[]) => {
    const totalReports = reports.length
    const resolvedReports = reports.filter(r => 
      r.status === 'Resolved' || r.status === 'completed'
    ).length
    const resolutionRate = totalReports > 0 ? (resolvedReports / totalReports) * 100 : 0
    const activeUsers = users.length
    const totalTokensAwarded = reports.reduce((sum, report) => 
      sum + (report.tokens_earned || 0), 0
    )

    return {
      totalReports,
      resolutionRate: Math.round(resolutionRate),
      avgResolutionTime: 2.5, // Mock data - would calculate from actual resolution times
      activeUsers,
      totalTokensAwarded
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-8 h-8 border-2 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Loading analytics...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Reports</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.kpis.totalReports}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Resolution Rate</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.kpis.resolutionRate}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Resolution</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.kpis.avgResolutionTime}d</p>
            </div>
            <TrendingDown className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.kpis.activeUsers}</p>
            </div>
            <Users className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tokens Awarded</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.kpis.totalTokensAwarded}</p>
            </div>
            <Award className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Reports Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Reports</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.monthlyReports}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="reports" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* User Growth Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.userGrowth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Waste Type Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Waste Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.wasteTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {analyticsData.wasteTypeData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Districts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Districts by Reports</h3>
          <div className="space-y-3">
            {analyticsData.districtData.slice(0, 8).map((district, index) => (
              <div key={district.district} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-xs font-medium text-green-600">{index + 1}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{district.district}</span>
                </div>
                <span className="text-sm text-gray-500">{district.count} reports</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}