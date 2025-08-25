import { useState, useEffect } from 'react';
import { Users, Truck, ClipboardList, CheckCircle, Clock, Building2, LogOut, Plus, Search, Filter, BarChart3, MapPin, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext'
import { fetchBranchAssignments, fetchWorkers, fetchVehicles, fetchTasks, fetchWasteReports, BranchAssignment, Worker, Vehicle, Task, WasteReport } from '../../lib/supabase';
import { StatsCard } from '../../components/Branch/StatsCard';
import { AssignmentCard } from '../../components/Branch/AssignmentCard';
import { WorkerCard } from '../../components/Branch/WorkerCard';
import { VehicleCard } from '../../components/Branch/VehicleCard';
import { TaskCard } from '../../components/Branch/TaskCard';
import { AddWorkerModal } from '../../components/Branch/AddWorkerModal';
import { AddTaskModal } from '../../components/Branch/AddTaskModal';
import { AssignmentDetailsModal } from '../../components/Branch/AssingmentDetailsModal';

export function BranchManagerDashboard() {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Data states
  const [assignments, setAssignments] = useState<BranchAssignment[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [wasteReports, setWasteReports] = useState<WasteReport[]>([]);

  // Modal states
  const [showAddWorker, setShowAddWorker] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<BranchAssignment | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [
        assignmentsData,
        workersData,
        vehiclesData,
        tasksData,
        reportsData
      ] = await Promise.all([
        fetchBranchAssignments(),
        fetchWorkers(),
        fetchVehicles(),
        fetchTasks(),
        fetchWasteReports()
      ]);

      setAssignments(assignmentsData);
      setWorkers(workersData);
      setVehicles(vehiclesData);
      setTasks(tasksData);
      setWasteReports(reportsData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const stats = {
    totalAssignments: assignments.length,
    pendingAssignments: assignments.filter(a => a.status === 'pending_assignment').length,
    inProgressAssignments: assignments.filter(a => a.status === 'in_progress').length,
    completedAssignments: assignments.filter(a => a.status === 'completed' || a.status === 'verified').length,
    totalWorkers: workers.length,
    activeWorkers: workers.filter(w => w.status === 'active').length,
    busyWorkers: workers.filter(w => w.status === 'busy').length,
    totalVehicles: vehicles.length,
    availableVehicles: vehicles.filter(v => v.availability === 'available').length,
    onRouteVehicles: vehicles.filter(v => v.availability === 'on_route').length,
    totalTasks: tasks.length,
    pendingTasks: tasks.filter(t => t.status === 'pending').length,
    completedTasks: tasks.filter(t => t.status === 'completed').length,
    totalReports: wasteReports.length
  };

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.district.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || assignment.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredWorkers = workers.filter(worker => {
    const matchesSearch = worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || worker.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Branch Manager Dashboard</h1>
                <p className="text-sm text-gray-600">Waste Management System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span className="font-medium">{user?.email}</span>
                <span className="text-gray-400">•</span>
                <span className="capitalize">{user?.role?.replace('_', ' ')}</span>
              </div>
              <button
                onClick={() => setShowAddWorker(true)}
                className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Worker</span>
              </button>
              <button
                onClick={() => setShowAddTask(true)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Task</span>
              </button>
              <button
                onClick={logout}
                className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200">
        <div className="px-6">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'assignments', label: 'Assignments', icon: ClipboardList },
              { id: 'workers', label: 'Workers', icon: Users },
              { id: 'vehicles', label: 'Vehicles', icon: Truck },
              { id: 'tasks', label: 'Tasks', icon: Clock },
              { id: 'reports', label: 'Reports', icon: MapPin }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Assignments"
                value={stats.totalAssignments}
                icon={ClipboardList}
                color="blue"
                subtitle={`${stats.pendingAssignments} pending`}
              />
              <StatsCard
                title="Active Workers"
                value={stats.activeWorkers}
                icon={Users}
                color="green"
                subtitle={`${stats.busyWorkers} busy`}
              />
              <StatsCard
                title="Available Vehicles"
                value={stats.availableVehicles}
                icon={Truck}
                color="yellow"
                subtitle={`${stats.onRouteVehicles} on route`}
              />
              <StatsCard
                title="Completed Tasks"
                value={stats.completedTasks}
                icon={CheckCircle}
                color="emerald"
                subtitle={`${stats.pendingTasks} pending`}
              />
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Assignments</h3>
                <div className="space-y-3">
                  {assignments.slice(0, 5).map(assignment => (
                    <div key={assignment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{assignment.location}</p>
                        <p className="text-sm text-gray-600">{assignment.waste_type} waste</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        assignment.status === 'completed' ? 'bg-green-100 text-green-800' :
                        assignment.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                        assignment.status === 'assigned' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {assignment.status.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Worker Status</h3>
                <div className="space-y-3">
                  {workers.slice(0, 5).map(worker => (
                    <div key={worker.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{worker.name}</p>
                        <p className="text-sm text-gray-600">{worker.role}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        worker.status === 'active' ? 'bg-green-100 text-green-800' :
                        worker.status === 'busy' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {worker.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search assignments..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="pending_assignment">Pending</option>
                    <option value="assigned">Assigned</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="verified">Verified</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Assignments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAssignments.map(assignment => (
                <AssignmentCard
                  key={assignment.id}
                  assignment={assignment}
                  onClick={() => setSelectedAssignment(assignment)}
                />
              ))}
            </div>

            {filteredAssignments.length === 0 && (
              <div className="text-center py-12">
                <ClipboardList className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No assignments found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'workers' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search workers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="busy">Busy</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Workers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredWorkers.map(worker => (
                <WorkerCard
                  key={worker.id}
                  worker={worker}
                  onEdit={() => {}}
                  onDelete={() => {}}
                />
              ))}
            </div>

            {filteredWorkers.length === 0 && (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No workers found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'vehicles' && (
          <div className="space-y-6">
            {/* Vehicles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>

            {vehicles.length === 0 && (
              <div className="text-center py-12">
                <Truck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No vehicles found</h3>
                <p className="text-gray-500">No vehicles are currently registered</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="space-y-6">
            {/* Tasks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>

            {tasks.length === 0 && (
              <div className="text-center py-12">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
                <p className="text-gray-500">No tasks are currently assigned</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            {/* Reports Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wasteReports.map(report => (
                <div key={report.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">{report.title || 'Waste Report'}</h3>
                      <p className="text-sm text-gray-600">{report.location}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      report.status === 'resolved' ? 'bg-green-100 text-green-800' :
                      report.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.status || 'pending'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">{report.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="capitalize">{report.waste_type} waste</span>
                    <span>{new Date(report.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>

            {wasteReports.length === 0 && (
              <div className="text-center py-12">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No reports found</h3>
                <p className="text-gray-500">No waste reports are currently available</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modals */}
      {showAddWorker && (
        <AddWorkerModal
          isOpen={showAddWorker}
          onClose={() => setShowAddWorker(false)}
          onSuccess={loadDashboardData}
        />
      )}

      {showAddTask && (
        <AddTaskModal
          isOpen={showAddTask}
          onClose={() => setShowAddTask(false)}
          workers={workers}
          vehicles={vehicles}
          onSuccess={loadDashboardData}
        />
      )}

      {selectedAssignment && (
        <AssignmentDetailsModal
          isOpen={!!selectedAssignment}
          onClose={() => setSelectedAssignment(null)}
          assignment={selectedAssignment}
          workers={workers}
          vehicles={vehicles}
          onUpdate={loadDashboardData}
        />
      )}
    </div>
  );
}

export default BranchManagerDashboard;