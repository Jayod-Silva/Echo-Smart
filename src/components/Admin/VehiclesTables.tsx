import { useState } from 'react'
import { Truck, MapPin, Fuel, Calendar, Edit, Eye, Plus, X, CheckCircle, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface Vehicle {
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
}

interface VehiclesTableProps {
  vehicles: Vehicle[]
  onStatusUpdate?: (vehicleId: string, newStatus: string) => void
  onAvailabilityUpdate?: (vehicleId: string, newAvailability: string) => void
  onRefresh?: () => void
}

const statusColors = {
  'active': 'bg-green-100 text-green-800',
  'maintenance': 'bg-yellow-100 text-yellow-800',
  'inactive': 'bg-red-100 text-red-800'
}

const availabilityColors = {
  'available': 'bg-green-100 text-green-800',
  'on_route': 'bg-blue-100 text-blue-800',
  'maintenance': 'bg-yellow-100 text-yellow-800'
}

export function VehiclesTable({ vehicles, onRefresh }: VehiclesTableProps) {
  const [selectedType, setSelectedType] = useState<string>('')
  const [selectedStatus, setSelectedStatus] = useState<string>('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState<Vehicle | null>(null)
  const [showEditModal, setShowEditModal] = useState<Vehicle | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [newVehicle, setNewVehicle] = useState({
    vehicle_id: '',
    type: 'truck',
    capacity: '5 tons',
    current_location: '',
    fuel_level: 100
  })

  const filteredVehicles = vehicles.filter(vehicle => {
    return (
      (!selectedType || vehicle.type === selectedType) &&
      (!selectedStatus || vehicle.status === selectedStatus)
    )
  })

  const uniqueTypes = [...new Set(vehicles.map(v => v.type))].filter(Boolean)
  const statuses = ['active', 'maintenance', 'inactive']

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 5000)
  }

  const handleStatusUpdate = async (vehicleId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('vehicles')
        .update({ status: newStatus })
        .eq('id', vehicleId)

      if (error) throw error
      
      showMessage('success', `Status updated to ${newStatus}`)
      if (onRefresh) onRefresh()
    } catch (error) {
      console.error('Error updating status:', error)
      showMessage('error', 'Failed to update status')
    }
  }

  const handleAvailabilityUpdate = async (vehicleId: string, newAvailability: string) => {
    try {
      const { error } = await supabase
        .from('vehicles')
        .update({ availability: newAvailability })
        .eq('id', vehicleId)

      if (error) throw error
      
      showMessage('success', `Availability updated to ${newAvailability}`)
      if (onRefresh) onRefresh()
    } catch (error) {
      console.error('Error updating availability:', error)
      showMessage('error', 'Failed to update availability')
    }
  }

  const getFuelLevelColor = (level: number) => {
    if (level >= 70) return 'text-green-600'
    if (level >= 30) return 'text-yellow-600'
    return 'text-red-600'
  }

  const handleAddVehicle = async () => {
    setLoading(true)
    try {
      const { error } = await supabase
        .from('vehicles')
        .insert([{
          ...newVehicle,
          status: 'active',
          availability: 'available',
          total_jobs: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])

      if (error) throw error

      setShowAddModal(false)
      setNewVehicle({
        vehicle_id: '',
        type: 'truck',
        capacity: '5 tons',
        current_location: '',
        fuel_level: 100
      })
      showMessage('success', 'Vehicle added successfully!')
      if (onRefresh) onRefresh()
    } catch (error) {
      console.error('Error adding vehicle:', error)
      showMessage('error', 'Failed to add vehicle')
    } finally {
      setLoading(false)
    }
  }

  const handleEditVehicle = async () => {
    if (!showEditModal) return
    
    setLoading(true)
    try {
      const { error } = await supabase
        .from('vehicles')
        .update({
          vehicle_id: showEditModal.vehicle_id,
          type: showEditModal.type,
          capacity: showEditModal.capacity,
          current_location: showEditModal.current_location,
          fuel_level: showEditModal.fuel_level,
          updated_at: new Date().toISOString()
        })
        .eq('id', showEditModal.id)

      if (error) throw error

      setShowEditModal(null)
      showMessage('success', 'Vehicle updated successfully!')
      if (onRefresh) onRefresh()
    } catch (error) {
      console.error('Error updating vehicle:', error)
      showMessage('error', 'Failed to update vehicle')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {message && (
          <div className={`mx-6 mt-6 p-4 rounded-lg flex items-center ${
            message.type === 'success' 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
            )}
            <span className={`text-sm font-medium ${
              message.type === 'success' ? 'text-green-800' : 'text-red-800'
            }`}>
              {message.text}
            </span>
          </div>
        )}

        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h3 className="text-lg font-semibold text-gray-900">Vehicle Fleet</h3>
            
            <div className="flex flex-wrap gap-3">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                {uniqueTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Statuses</option>
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>

              <button 
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              >
                <Plus className="w-4 h-4 mr-2 inline" />
                Add Vehicle
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vehicle Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Availability
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fuel Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Maintenance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <Truck className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{vehicle.vehicle_id}</div>
                        <div className="text-sm text-gray-500">{vehicle.type}</div>
                        <div className="text-xs text-gray-400">Capacity: {vehicle.capacity}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={vehicle.status}
                      onChange={(e) => handleStatusUpdate(vehicle.id, e.target.value)}
                      className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-2 focus:ring-green-500 ${
                        statusColors[vehicle.status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <option value="active">Active</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={vehicle.availability}
                      onChange={(e) => handleAvailabilityUpdate(vehicle.id, e.target.value)}
                      className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-2 focus:ring-green-500 ${
                        availabilityColors[vehicle.availability as keyof typeof availabilityColors] || 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <option value="available">Available</option>
                      <option value="on_route">On Route</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                      {vehicle.current_location || 'Not specified'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Fuel className="w-4 h-4 mr-2 text-gray-400" />
                      <span className={`text-sm font-medium ${getFuelLevelColor(vehicle.fuel_level)}`}>
                        {vehicle.fuel_level}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                        <div>
                          <div className="text-xs text-gray-500">Next:</div>
                          <div>{vehicle.next_maintenance ? new Date(vehicle.next_maintenance).toLocaleDateString() : 'Not scheduled'}</div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setShowViewModal(vehicle)}
                        className="inline-flex items-center px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button 
                        onClick={() => setShowEditModal(vehicle)}
                        className="inline-flex items-center px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredVehicles.length === 0 && (
          <div className="text-center py-12">
            <Truck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No vehicles found</h3>
            <p className="text-gray-500">Try adjusting your filters to see more results.</p>
          </div>
        )}
      </div>

      {/* Add Vehicle Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Add New Vehicle</h3>
              <button onClick={() => setShowAddModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle ID</label>
                <input
                  type="text"
                  value={newVehicle.vehicle_id}
                  onChange={(e) => setNewVehicle({...newVehicle, vehicle_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="VH-001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select
                  value={newVehicle.type}
                  onChange={(e) => setNewVehicle({...newVehicle, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="truck">Truck</option>
                  <option value="van">Van</option>
                  <option value="compactor">Compactor</option>
                  <option value="recycling_truck">Recycling Truck</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                <input
                  type="text"
                  value={newVehicle.capacity}
                  onChange={(e) => setNewVehicle({...newVehicle, capacity: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="5 tons"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Location</label>
                <input
                  type="text"
                  value={newVehicle.current_location}
                  onChange={(e) => setNewVehicle({...newVehicle, current_location: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Colombo Central Depot"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Level (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={newVehicle.fuel_level}
                  onChange={(e) => setNewVehicle({...newVehicle, fuel_level: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAddVehicle}
                disabled={loading || !newVehicle.vehicle_id}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add Vehicle'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Vehicle Modal */}
      {showViewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">Vehicle Details</h3>
                <p className="text-green-100 mt-1">Complete vehicle information and status</p>
              </div>
              <button onClick={() => setShowViewModal(null)}>
                <X className="w-6 h-6 text-white hover:text-gray-200 bg-white/20 rounded-full p-1 hover:bg-white/30 transition-colors" />
              </button>
            </div>
            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Basic Information</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Vehicle ID</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{showViewModal.vehicle_id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Type</label>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mt-1">
                        {showViewModal.type}
                      </span>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Capacity</label>
                      <p className="text-lg font-medium text-gray-900 mt-1">{showViewModal.capacity}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Status</label>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${
                        statusColors[showViewModal.status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800'
                      }`}>
                        {showViewModal.status}
                      </span>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Availability</label>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${
                        availabilityColors[showViewModal.availability as keyof typeof availabilityColors] || 'bg-gray-100 text-gray-800'
                      }`}>
                        {showViewModal.availability}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Operational Details</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Current Location</label>
                      <div className="flex items-center mt-1">
                        <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-lg font-medium text-gray-900">{showViewModal.current_location || 'Not specified'}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Fuel Level</label>
                      <div className="flex items-center mt-1">
                        <Fuel className="w-4 h-4 text-gray-400 mr-2" />
                        <span className={`text-lg font-semibold ${getFuelLevelColor(showViewModal.fuel_level)}`}>
                          {showViewModal.fuel_level}%
                        </span>
                        <div className="ml-3 flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              showViewModal.fuel_level >= 70 ? 'bg-green-500' :
                              showViewModal.fuel_level >= 30 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${showViewModal.fuel_level}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Total Jobs</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{showViewModal.total_jobs}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Last Maintenance</label>
                      <div className="flex items-center mt-1">
                        <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">
                          {showViewModal.last_maintenance ? new Date(showViewModal.last_maintenance).toLocaleDateString() : 'Not recorded'}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Next Maintenance</label>
                      <div className="flex items-center mt-1">
                        <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">
                          {showViewModal.next_maintenance ? new Date(showViewModal.next_maintenance).toLocaleDateString() : 'Not scheduled'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Vehicle Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Edit Vehicle</h3>
                <p className="text-green-100 mt-1">Update vehicle information</p>
              </div>
              <button onClick={() => setShowEditModal(null)}>
                <X className="w-6 h-6 text-white hover:text-gray-200 bg-white/20 rounded-full p-1 hover:bg-white/30 transition-colors" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Vehicle ID</label>
                <input
                  type="text"
                  value={showEditModal.vehicle_id}
                  onChange={(e) => setShowEditModal({...showEditModal, vehicle_id: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Type</label>
                <select
                  value={showEditModal.type}
                  onChange={(e) => setShowEditModal({...showEditModal, type: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="truck">Truck</option>
                  <option value="van">Van</option>
                  <option value="compactor">Compactor</option>
                  <option value="recycling_truck">Recycling Truck</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Capacity</label>
                <input
                  type="text"
                  value={showEditModal.capacity}
                  onChange={(e) => setShowEditModal({...showEditModal, capacity: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Current Location</label>
                <input
                  type="text"
                  value={showEditModal.current_location}
                  onChange={(e) => setShowEditModal({...showEditModal, current_location: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Fuel Level (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={showEditModal.fuel_level}
                  onChange={(e) => setShowEditModal({...showEditModal, fuel_level: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-4">
              <button
                onClick={() => setShowEditModal(null)}
                className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleEditVehicle}
                disabled={loading}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Vehicle'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}