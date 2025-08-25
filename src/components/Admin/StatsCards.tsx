import { FileText, CheckCircle, Clock, Users, Truck, Building2 } from 'lucide-react'

interface StatsCardsProps {
  stats: {
    totalReports: number
    resolvedReports: number
    pendingReports: number
    activeUsers: number
    availableVehicles: number
    activeBranches: number
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: 'Total Reports',
      value: stats.totalReports,
      icon: FileText,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Resolved Reports',
      value: stats.resolvedReports,
      icon: CheckCircle,
      color: 'bg-green-500',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Pending Reports',
      value: stats.pendingReports,
      icon: Clock,
      color: 'bg-yellow-500',
      change: '-3%',
      changeType: 'negative'
    },
    {
      title: 'Active Users',
      value: stats.activeUsers,
      icon: Users,
      color: 'bg-purple-500',
      change: '+15%',
      changeType: 'positive'
    },
    {
      title: 'Available Vehicles',
      value: stats.availableVehicles,
      icon: Truck,
      color: 'bg-indigo-500',
      change: '0%',
      changeType: 'neutral'
    },
    {
      title: 'Active Branches',
      value: stats.activeBranches,
      icon: Building2,
      color: 'bg-teal-500',
      change: '+2%',
      changeType: 'positive'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{card.value.toLocaleString()}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    card.changeType === 'positive' ? 'text-green-600' : 
                    card.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {card.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">from last month</span>
                </div>
              </div>
              <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}