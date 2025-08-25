import { useState } from 'react'
import { Building2, MapPin, Phone, Users, Truck, Edit, Eye, Plus, X, CheckCircle, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface Branch {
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
}

interface BranchesTableProps {
  branches: Branch[]
  onStatusUpdate?: (branchId: string, newStatus: string) => void
  onRefresh?: () => void
}

const statusColors = {
  'active': 'bg-green-100 text-green-800',
  'inactive': 'bg-red-100 text-red-800',
  'under_renovation': 'bg-yellow-100 text-yellow-800'
}

const sriLankanDistricts = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 
  'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 
  'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 
  'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'
]

export function BranchesTable({ branches, onRefresh }: BranchesTableProps) {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('')
  const [selectedStatus, setSelectedStatus] = useState<string>('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState<Branch | null>(null)
  const [showEditModal, setShowEditModal] = useState<Branch | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [newBranch, setNewBranch] = useState({
    branch_id: '',
    name: '',
    district: '',
    address: '',
    phone: '',
    manager: '',
    capacity: 10,
    staff_count: 5,
    operating_hours: '8:00 AM - 6:00 PM'
  })

  const filteredBranches = branches.filter(branch => {
    return (
      (!selectedDistrict || branch.district.toLowerCase() === selectedDistrict.toLowerCase()) &&
      (!selectedStatus || branch.status.toLowerCase() === selectedStatus.toLowerCase())
    )
  })

  const statuses = ['active', 'inactive', 'under_renovation']

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 5000)
  }

  const handleStatusUpdate = async (branchId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('branches')
        .update({ status: newStatus })
        .eq('id', branchId)

      if (error) throw error
      
      showMessage('success', `Status updated to ${newStatus}`)
      if (onRefresh) onRefresh()
    } catch (error) {
      console.error('Error updating status:', error)
      showMessage('error', 'Failed to update status')
    }
  }

  const handleAddBranch = async () => {
    setLoading(true)
    try {
      const { error } = await supabase
        .from('branches')
        .insert([{
          ...newBranch,
          status: 'active',
          current_vehicles: 0,
          services: ['waste_collection', 'recycling'],
          coverage_area: newBranch.district,
          monthly_collections: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])

      if (error) throw error

      setShowAddModal(false)
      setNewBranch({
        branch_id: '',
        name: '',
        district: '',
        address: '',
        phone: '',
        manager: '',
        capacity: 10,
        staff_count: 5,
        operating_hours: '8:00 AM - 6:00 PM'
      })
      showMessage('success', 'Branch added successfully!')
      if (onRefresh) onRefresh()
    } catch (error) {
      console.error('Error adding branch:', error)
      showMessage('error', 'Failed to add branch')
    } finally {
      setLoading(false)
    }
  }

  const handleEditBranch = async () => {
    if (!showEditModal) return
    
    setLoading(true)
    try {
      const { error } = await supabase
        .from('branches')
        .update({
          branch_id: showEditModal.branch_id,
          name: showEditModal.name,
          district: showEditModal.district,
          address: showEditModal.address,
          phone: showEditModal.phone,
          manager: showEditModal.manager,
          capacity: showEditModal.capacity,
          staff_count: showEditModal.staff_count,
          operating_hours: showEditModal.operating_hours,
          updated_at: new Date().toISOString()
        })
        .eq('id', showEditModal.id)

      if (error) throw error

      setShowEditModal(null)
      showMessage('success', 'Branch updated successfully!')
      if (onRefresh) onRefresh()
    } catch (error) {
      console.error('Error updating branch:', error)
      showMessage('error', 'Failed to update branch')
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
          <h3 className="text-lg font-semibold text-gray-900">Branch Management</h3>
          
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All Districts</option>
              {sriLankanDistricts.map(district => (
                <option key={district} value={district}>{district}</option>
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
                  {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
                </option>
              ))}
            </select>

            <button onClick={() => setShowAddModal(true)} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
              <Plus className="w-4 h-4 mr-2 inline" />
              Add Branch
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Branch Details
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Location
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Resources
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Performance
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredBranches.map((branch) => (
              <tr key={branch.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                      <Building2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{branch.name}</div>
                      <div className="text-sm text-gray-500">ID: {branch.branch_id}</div>
                      <div className="text-xs text-gray-400">Manager: {branch.manager}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    <div className="flex items-center mb-1">
                      <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                      {branch.district}
                    </div>
                    <div className="text-xs text-gray-500">{branch.address}</div>
                    {branch.phone && (
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <Phone className="w-3 h-3 mr-1" />
                        {branch.phone}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    value={branch.status}
                    onChange={(e) => handleStatusUpdate(branch.id, e.target.value)}
                    className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-2 focus:ring-green-500 ${
                      statusColors[branch.status as keyof typeof statusColors] || 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="under_renovation">Under Renovation</option>
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    <div className="flex items-center mb-1">
                      <Users className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{branch.staff_count} Staff</span>
                    </div>
                    <div className="flex items-center">
                      <Truck className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{branch.current_vehicles}/{branch.capacity} Vehicles</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    <div className="font-medium">{branch.monthly_collections}</div>
                    <div className="text-xs text-gray-500">Collections/month</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => setShowViewModal(branch)}
                      className="inline-flex items-center px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button 
                      onClick={() => setShowEditModal(branch)}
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

      {filteredBranches.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No branches found</h3>
          <p className="text-gray-500">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>

      {/* Add Branch Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Add New Branch</h3>
              <button onClick={() => setShowAddModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Branch ID</label>
                <input
                  type="text"
                  value={newBranch.branch_id}
                  onChange={(e) => setNewBranch({...newBranch, branch_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="BR-COL-01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Branch Name</label>
                <input
                  type="text"
                  value={newBranch.name}
                  onChange={(e) => setNewBranch({...newBranch, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Colombo Central Branch"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                <select
                  value={newBranch.district}
                  onChange={(e) => setNewBranch({...newBranch, district: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select District</option>
                  {sriLankanDistricts.map(district => (
                    <option key={district} value={district}>{district}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <textarea
                  value={newBranch.address}
                  onChange={(e) => setNewBranch({...newBranch, address: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  rows={2}
                  placeholder="123 Main Street, City"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="text"
                  value={newBranch.phone}
                  onChange={(e) => setNewBranch({...newBranch, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="+94112345678"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Manager</label>
                <input
                  type="text"
                  value={newBranch.manager}
                  onChange={(e) => setNewBranch({...newBranch, manager: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Manager Name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                  <input
                    type="number"
                    value={newBranch.capacity}
                    onChange={(e) => setNewBranch({...newBranch, capacity: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Staff Count</label>
                  <input
                    type="number"
                    value={newBranch.staff_count}
                    onChange={(e) => setNewBranch({...newBranch, staff_count: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Operating Hours</label>
                <input
                  type="text"
                  value={newBranch.operating_hours}
                  onChange={(e) => setNewBranch({...newBranch, operating_hours: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="8:00 AM - 6:00 PM"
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
                onClick={handleAddBranch}
                disabled={loading || !newBranch.branch_id || !newBranch.name}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add Branch'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Branch Modal */}
      {showViewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">Branch Details</h3>
                <p className="text-green-100 mt-1">Complete branch information and operations</p>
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
                      <label className="text-sm font-medium text-gray-500 block">Branch ID</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{showViewModal.branch_id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Name</label>
                      <p className="text-lg font-medium text-gray-900 mt-1">{showViewModal.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">District</label>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800 mt-1">
                        {showViewModal.district}
                      </span>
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
                      <label className="text-sm font-medium text-gray-500 block">Manager</label>
                      <div className="flex items-center mt-1">
                        <Users className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-lg font-medium text-gray-900">{showViewModal.manager}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Operational Details</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Vehicle Capacity</label>
                      <div className="flex items-center mt-1">
                        <Truck className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-lg font-semibold text-gray-900">{showViewModal.capacity} vehicles</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Current Vehicles</label>
                      <div className="flex items-center mt-1">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 mr-3">
                          <div 
                            className="h-2 bg-green-500 rounded-full"
                            style={{ width: `${(showViewModal.current_vehicles / showViewModal.capacity) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {showViewModal.current_vehicles}/{showViewModal.capacity}
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Staff Count</label>
                      <div className="flex items-center mt-1">
                        <Users className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-lg font-semibold text-gray-900">{showViewModal.staff_count} staff</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Operating Hours</label>
                      <p className="text-lg font-medium text-gray-900 mt-1">{showViewModal.operating_hours}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 block">Monthly Collections</label>
                      <p className="text-lg font-semibold text-gray-900 mt-1">{showViewModal.monthly_collections}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 bg-gray-50 rounded-xl p-6">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500 block">Address</label>
                    <div className="flex items-center mt-1">
                      <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-lg font-medium text-gray-900">{showViewModal.address || 'Not specified'}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 block">Phone</label>
                    <div className="flex items-center mt-1">
                      <Phone className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-lg font-medium text-gray-900">{showViewModal.phone || 'Not specified'}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500 block">Coverage Area</label>
                    <p className="text-lg font-medium text-gray-900 mt-1">{showViewModal.coverage_area || 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Branch Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 p-6 text-white rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Edit Branch</h3>
                <p className="text-green-100 mt-1">Update branch information</p>
              </div>
              <button onClick={() => setShowEditModal(null)}>
                <X className="w-6 h-6 text-white hover:text-gray-200 bg-white/20 rounded-full p-1 hover:bg-white/30 transition-colors" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Branch ID</label>
                <input
                  type="text"
                  value={showEditModal.branch_id}
                  onChange={(e) => setShowEditModal({...showEditModal, branch_id: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Branch Name</label>
                <input
                  type="text"
                  value={showEditModal.name}
                  onChange={(e) => setShowEditModal({...showEditModal, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">District</label>
                <select
                  value={showEditModal.district}
                  onChange={(e) => setShowEditModal({...showEditModal, district: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {sriLankanDistricts.map(district => (
                    <option key={district} value={district}>{district}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Address</label>
                <textarea
                  value={showEditModal.address}
                  onChange={(e) => setShowEditModal({...showEditModal, address: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Phone</label>
                <input
                  type="text"
                  value={showEditModal.phone}
                  onChange={(e) => setShowEditModal({...showEditModal, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Manager</label>
                <input
                  type="text"
                  value={showEditModal.manager}
                  onChange={(e) => setShowEditModal({...showEditModal, manager: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Capacity</label>
                  <input
                    type="number"
                    value={showEditModal.capacity}
                    onChange={(e) => setShowEditModal({...showEditModal, capacity: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Staff Count</label>
                  <input
                    type="number"
                    value={showEditModal.staff_count}
                    onChange={(e) => setShowEditModal({...showEditModal, staff_count: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Operating Hours</label>
                <input
                  type="text"
                  value={showEditModal.operating_hours}
                  onChange={(e) => setShowEditModal({...showEditModal, operating_hours: e.target.value})}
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
                onClick={handleEditBranch}
                disabled={loading}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Branch'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}