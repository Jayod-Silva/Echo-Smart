import { useState, useEffect } from 'react'
import { Gift, Plus, Edit, Eye, Trash2, X, CheckCircle, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

interface RedemptionPartner {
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

interface MarketplaceItem {
  id: string
  title: string
  description: string
  image_url: string
  token_price: number
  category: string
  stock_quantity: number
  is_available: boolean
  partner_id: string
  created_at: string
  updated_at: string
}

// Helper to upload image to Supabase Storage and get public URL
async function uploadImage(file: File, folder: string) {
  const fileExt = file.name.split('.').pop()
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`
  const { error } = await supabase.storage
    .from('marketplace-images')
    .upload(fileName, file)
  if (error) throw error

  const { data } = supabase.storage
    .from('marketplace-images')
    .getPublicUrl(fileName)
  return data.publicUrl
}

export function RewardsTable() {
  const [partners, setPartners] = useState<RedemptionPartner[]>([])
  const [items, setItems] = useState<MarketplaceItem[]>([])
  const [activeTab, setActiveTab] = useState<'partners' | 'items'>('partners')
  const [loading, setLoading] = useState(true)
  const [showAddPartnerModal, setShowAddPartnerModal] = useState(false)
  const [showAddItemModal, setShowAddItemModal] = useState(false)
  const [showViewPartnerModal, setShowViewPartnerModal] = useState<RedemptionPartner | null>(null)
  const [showViewItemModal, setShowViewItemModal] = useState<MarketplaceItem | null>(null)
  const [showEditItemModal, setShowEditItemModal] = useState<MarketplaceItem | null>(null)
  const [actionLoading, setActionLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [newPartner, setNewPartner] = useState({
    name: '',
    description: '',
    logo_url: '',
    website_url: '',
    contact_email: ''
  })
  const [newItem, setNewItem] = useState({
    title: '',
    description: '',
    image_url: '',
    token_price: 10,
    category: 'general',
    stock_quantity: 1,
    partner_id: ''
  })

  useEffect(() => {
    loadData()
  }, [])

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 5000)
  }

  const loadData = async () => {
    try {
      const [partnersResult, itemsResult] = await Promise.all([
        supabase.from('redemption_partners').select('*').order('created_at', { ascending: false }),
        supabase.from('marketplace_items').select('*').order('created_at', { ascending: false })
      ])
      setPartners(partnersResult.data || [])
      setItems(itemsResult.data || [])
    } catch (error) {
      console.error('Error loading rewards data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddPartner = async () => {
    setActionLoading(true)
    try {
      const { error } = await supabase
        .from('redemption_partners')
        .insert([{
          ...newPartner,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
      if (error) throw error

      setShowAddPartnerModal(false)
      setNewPartner({
        name: '',
        description: '',
        logo_url: '',
        website_url: '',
        contact_email: ''
      })
      loadData()
      showMessage('success', 'Partner added successfully!')
    } catch (error) {
      console.error('Error adding partner:', error)
      showMessage('error', 'Failed to add partner. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleAddItem = async () => {
    setActionLoading(true)
    try {
      const { error } = await supabase
        .from('marketplace_items')
        .insert([{
          ...newItem,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
      if (error) throw error

      setShowAddItemModal(false)
      setNewItem({
        title: '',
        description: '',
        image_url: '',
        token_price: 10,
        category: 'general',
        stock_quantity: 1,
        partner_id: ''
      })
      loadData()
      showMessage('success', 'Item added successfully!')
    } catch (error) {
      console.error('Error adding item:', error)
      showMessage('error', 'Failed to add item. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleUpdatePartnerStatus = async (partnerId: string, isActive: boolean) => {
    setActionLoading(true)
    try {
      const { error } = await supabase
        .from('redemption_partners')
        .update({ 
          is_active: isActive,
          updated_at: new Date().toISOString()
        })
        .eq('id', partnerId)

      if (error) throw error

      loadData()
      showMessage('success', `Partner status updated to ${isActive ? 'active' : 'inactive'}`)
    } catch (error) {
      console.error('Error updating partner status:', error)
      showMessage('error', 'Failed to update partner status. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleUpdateItemStatus = async (itemId: string, isAvailable: boolean) => {
    setActionLoading(true)
    try {
      const { error } = await supabase
        .from('marketplace_items')
        .update({ 
          is_available: isAvailable,
          updated_at: new Date().toISOString()
        })
        .eq('id', itemId)

      if (error) throw error

      loadData()
      showMessage('success', `Item status updated to ${isAvailable ? 'available' : 'unavailable'}`)
    } catch (error) {
      console.error('Error updating item status:', error)
      showMessage('error', 'Failed to update item status. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleDeletePartner = async (partnerId: string) => {
    setActionLoading(true)
    try {
      const { error } = await supabase
        .from('redemption_partners')
        .delete()
        .eq('id', partnerId)

      if (error) throw error

      loadData()
      showMessage('success', 'Partner deleted successfully!')
    } catch (error) {
      console.error('Error deleting partner:', error)
      showMessage('error', 'Failed to delete partner. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleDeleteItem = async (itemId: string) => {
    setActionLoading(true)
    try {
      const { error } = await supabase
        .from('marketplace_items')
        .delete()
        .eq('id', itemId)

      if (error) throw error

      loadData()
      showMessage('success', 'Item deleted successfully!')
    } catch (error) {
      console.error('Error deleting item:', error)
      showMessage('error', 'Failed to delete item. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleEditItem = async () => {
    if (!showEditItemModal) return
    
    setActionLoading(true)
    try {
      const { error } = await supabase
        .from('marketplace_items')
        .update({
          title: showEditItemModal.title,
          description: showEditItemModal.description,
          image_url: showEditItemModal.image_url,
          token_price: showEditItemModal.token_price,
          category: showEditItemModal.category,
          stock_quantity: showEditItemModal.stock_quantity,
          partner_id: showEditItemModal.partner_id,
          updated_at: new Date().toISOString()
        })
        .eq('id', showEditItemModal.id)

      if (error) throw error

      setShowEditItemModal(null)
      loadData()
      showMessage('success', 'Item updated successfully!')
    } catch (error) {
      console.error('Error updating item:', error)
      showMessage('error', 'Failed to update item. Please try again.')
    } finally {
      setActionLoading(false)
    }
  }

  const confirmDelete = (type: 'partner' | 'item', id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete this ${type}: "${name}"? This action cannot be undone.`)) {
      if (type === 'partner') {
        handleDeletePartner(id)
      } else {
        handleDeleteItem(id)
      }
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-8 h-8 border-2 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Loading rewards data...</p>
      </div>
    )
  }

  return (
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
          <h3 className="text-lg font-semibold text-gray-900">Rewards & Partners</h3>
          
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('partners')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === 'partners'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Partners ({partners.length})
              </button>
              <button
                onClick={() => setActiveTab('items')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === 'items'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Items ({items.length})
              </button>
            </div>
            
            <button 
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center"
              onClick={() => activeTab === 'partners' ? setShowAddPartnerModal(true) : setShowAddItemModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add {activeTab === 'partners' ? 'Partner' : 'Item'}
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'partners' ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Partner Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {partners.map((partner) => (
                <tr key={partner.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                        {partner.logo_url ? (
                          <img 
                            src={partner.logo_url} 
                            alt={partner.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                        ) : (
                          <Gift className="w-5 h-5 text-purple-600" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{partner.name}</div>
                        <div className="text-sm text-gray-500">{partner.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div>{partner.contact_email}</div>
                      {partner.website_url && (
                        <div className="text-xs text-blue-600">
                          <a href={partner.website_url} target="_blank" rel="noopener noreferrer">
                            {partner.website_url}
                          </a>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={partner.is_active ? 'active' : 'inactive'}
                      onChange={(e) => handleUpdatePartnerStatus(partner.id, e.target.value === 'active')}
                      disabled={actionLoading}
                      className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-2 focus:ring-green-500 ${
                        partner.is_active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setShowViewPartnerModal(partner)}
                        className="inline-flex items-center px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </button>
                      <button 
                        onClick={() => confirmDelete('partner', partner.id, partner.name)}
                        disabled={actionLoading}
                        className="inline-flex items-center px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {partners.length === 0 && (
            <div className="text-center py-12">
              <Gift className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No partners found</h3>
              <p className="text-gray-500">Add your first redemption partner to get started.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price & Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                        {item.image_url ? (
                          <img 
                            src={item.image_url} 
                            alt={item.title}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                        ) : (
                          <Gift className="w-5 h-5 text-yellow-600" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.title}</div>
                        <div className="text-sm text-gray-500">{item.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div className="font-medium">{item.token_price} tokens</div>
                      <div className="text-xs text-gray-500">{item.stock_quantity} in stock</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={item.is_available ? 'available' : 'unavailable'}
                      onChange={(e) => handleUpdateItemStatus(item.id, e.target.value === 'available')}
                      disabled={actionLoading}
                      className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-2 focus:ring-green-500 ${
                        item.is_available 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      <option value="available">Available</option>
                      <option value="unavailable">Unavailable</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setShowViewItemModal(item)}
                        className="inline-flex items-center px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button 
                        onClick={() => setShowEditItemModal(item)}
                        className="inline-flex items-center px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button 
                        onClick={() => confirmDelete('item', item.id, item.title)}
                        disabled={actionLoading}
                        className="inline-flex items-center px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {items.length === 0 && (
            <div className="text-center py-12">
              <Gift className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-500">Add your first marketplace item to get started.</p>
            </div>
          )}
        </div>
      )}

      {/* Add Partner Modal */}
      {showAddPartnerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Add New Partner</h3>
              <button onClick={() => setShowAddPartnerModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Partner Name</label>
                <input
                  type="text"
                  value={newPartner.name}
                  onChange={(e) => setNewPartner({...newPartner, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Partner Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newPartner.description}
                  onChange={(e) => setNewPartner({...newPartner, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  rows={3}
                  placeholder="Partner description"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
                <input
                  type="email"
                  value={newPartner.contact_email}
                  onChange={(e) => setNewPartner({...newPartner, contact_email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="contact@partner.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Website URL</label>
                <input
                  type="url"
                  value={newPartner.website_url}
                  onChange={(e) => setNewPartner({...newPartner, website_url: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="https://partner.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Logo Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      setActionLoading(true)
                      try {
                        const url = await uploadImage(file, 'partners')
                        setNewPartner({ ...newPartner, logo_url: url })
                        showMessage('success', 'Logo uploaded!')
                      } catch (error) {
                        showMessage('error', 'Failed to upload logo.')
                      } finally {
                        setActionLoading(false)
                      }
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
                {newPartner.logo_url && (
                  <img src={newPartner.logo_url} alt="Logo Preview" className="mt-2 w-16 h-16 rounded-lg object-cover" />
                )}
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddPartnerModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPartner}
                disabled={actionLoading || !newPartner.name}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {actionLoading ? 'Adding...' : 'Add Partner'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Item Modal */}
      {showAddItemModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Add New Item</h3>
              <button onClick={() => setShowAddItemModal(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Item Title</label>
                <input
                  type="text"
                  value={newItem.title}
                  onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Item title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newItem.description}
                  onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  rows={3}
                  placeholder="Item description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Token Price</label>
                  <input
                    type="number"
                    min="1"
                    value={newItem.token_price}
                    onChange={(e) => setNewItem({...newItem, token_price: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stock</label>
                  <input
                    type="number"
                    min="0"
                    value={newItem.stock_quantity}
                    onChange={(e) => setNewItem({...newItem, stock_quantity: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="general">General</option>
                  <option value="electronics">Electronics</option>
                  <option value="clothing">Clothing</option>
                  <option value="food">Food & Beverages</option>
                  <option value="books">Books</option>
                  <option value="vouchers">Vouchers</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Partner</label>
                <select
                  value={newItem.partner_id}
                  onChange={(e) => setNewItem({...newItem, partner_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Partner (Optional)</option>
                  {partners.map(partner => (
                    <option key={partner.id} value={partner.id}>{partner.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Item Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      setActionLoading(true)
                      try {
                        const url = await uploadImage(file, 'items')
                        setNewItem({ ...newItem, image_url: url })
                        showMessage('success', 'Image uploaded!')
                      } catch (error) {
                        showMessage('error', 'Failed to upload image.')
                      } finally {
                        setActionLoading(false)
                      }
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                />
                {newItem.image_url && (
                  <img src={newItem.image_url} alt="Item Preview" className="mt-2 w-16 h-16 rounded-lg object-cover" />
                )}
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowAddItemModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAddItem}
                disabled={actionLoading || !newItem.title}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {actionLoading ? 'Adding...' : 'Add Item'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Partner Modal */}
      {showViewPartnerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">Partner Details</h3>
                <p className="text-purple-100 mt-1">Complete partner information</p>
              </div>
              <button onClick={() => setShowViewPartnerModal(null)}>
                <X className="w-6 h-6 text-white hover:text-gray-200 bg-white/20 rounded-full p-1 hover:bg-white/30 transition-colors" />
              </button>
            </div>
            <div className="p-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-20 h-20 bg-purple-100 rounded-xl flex items-center justify-center">
                  {showViewPartnerModal.logo_url ? (
                    <img 
                      src={showViewPartnerModal.logo_url} 
                      alt={showViewPartnerModal.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                  ) : (
                    <Gift className="w-10 h-10 text-purple-600" />
                  )}
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gray-900">{showViewPartnerModal.name}</h4>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-2 ${
                    showViewPartnerModal.is_active 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {showViewPartnerModal.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">Description</h5>
                  <p className="text-gray-700 leading-relaxed">
                    {showViewPartnerModal.description || 'No description provided'}
                  </p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h5>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      <p className="text-gray-900">{showViewPartnerModal.contact_email}</p>
                    </div>
                    {showViewPartnerModal.website_url && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Website</label>
                        <a 
                          href={showViewPartnerModal.website_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 block"
                        >
                          {showViewPartnerModal.website_url}
                        </a>
                      </div>
                    )}
                    <div>
                      <label className="text-sm font-medium text-gray-500">Created</label>
                      <p className="text-gray-900">
                        {new Date(showViewPartnerModal.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Item Modal */}
      {showViewItemModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="bg-gradient-to-r from-yellow-600 to-orange-600 p-6 text-white rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">Item Details</h3>
                <p className="text-yellow-100 mt-1">Complete marketplace item information</p>
              </div>
              <button onClick={() => setShowViewItemModal(null)}>
                <X className="w-6 h-6 text-white hover:text-gray-200 bg-white/20 rounded-full p-1 hover:bg-white/30 transition-colors" />
              </button>
            </div>
            <div className="p-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-20 h-20 bg-yellow-100 rounded-xl flex items-center justify-center">
                  {showViewItemModal.image_url ? (
                    <img 
                      src={showViewItemModal.image_url} 
                      alt={showViewItemModal.title}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                  ) : (
                    <Gift className="w-10 h-10 text-yellow-600" />
                  )}
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gray-900">{showViewItemModal.title}</h4>
                  <div className="flex items-center space-x-3 mt-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {showViewItemModal.category}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      showViewItemModal.is_available 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {showViewItemModal.is_available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">Description</h5>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {showViewItemModal.description || 'No description provided'}
                  </p>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Token Price</label>
                      <p className="text-xl font-bold text-gray-900">{showViewItemModal.token_price} tokens</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Stock Quantity</label>
                      <p className="text-lg font-semibold text-gray-900">{showViewItemModal.stock_quantity}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h5>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Partner</label>
                      <p className="text-gray-900">
                        {showViewItemModal.partner_id 
                          ? partners.find(p => p.id === showViewItemModal.partner_id)?.name || 'Unknown Partner'
                          : 'No partner assigned'
                        }
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Created</label>
                      <p className="text-gray-900">
                        {new Date(showViewItemModal.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Last Updated</label>
                      <p className="text-gray-900">
                        {new Date(showViewItemModal.updated_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Item Modal */}
      {showEditItemModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Edit Item</h3>
                <p className="text-blue-100 mt-1">Update marketplace item information</p>
              </div>
              <button onClick={() => setShowEditItemModal(null)}>
                <X className="w-6 h-6 text-white hover:text-gray-200 bg-white/20 rounded-full p-1 hover:bg-white/30 transition-colors" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Item Title</label>
                <input
                  type="text"
                  value={showEditItemModal.title}
                  onChange={(e) => setShowEditItemModal({...showEditItemModal, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Description</label>
                <textarea
                  value={showEditItemModal.description}
                  onChange={(e) => setShowEditItemModal({...showEditItemModal, description: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Token Price</label>
                  <input
                    type="number"
                    min="1"
                    value={showEditItemModal.token_price}
                    onChange={(e) => setShowEditItemModal({...showEditItemModal, token_price: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Stock</label>
                  <input
                    type="number"
                    min="0"
                    value={showEditItemModal.stock_quantity}
                    onChange={(e) => setShowEditItemModal({...showEditItemModal, stock_quantity: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Category</label>
                <select
                  value={showEditItemModal.category}
                  onChange={(e) => setShowEditItemModal({...showEditItemModal, category: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="general">General</option>
                  <option value="electronics">Electronics</option>
                  <option value="clothing">Clothing</option>
                  <option value="food">Food & Beverages</option>
                  <option value="books">Books</option>
                  <option value="vouchers">Vouchers</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Partner</label>
                <select
                  value={showEditItemModal.partner_id}
                  onChange={(e) => setShowEditItemModal({...showEditItemModal, partner_id: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Partner (Optional)</option>
                  {partners.map(partner => (
                    <option key={partner.id} value={partner.id}>{partner.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Image URL</label>
                <input
                  type="url"
                  value={showEditItemModal.image_url}
                  onChange={(e) => setShowEditItemModal({...showEditItemModal, image_url: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-4">
              <button
                onClick={() => setShowEditItemModal(null)}
                className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleEditItem}
                disabled={actionLoading}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50"
              >
                {actionLoading ? 'Updating...' : 'Update Item'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}