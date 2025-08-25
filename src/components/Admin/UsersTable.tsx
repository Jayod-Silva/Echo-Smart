import { useState } from 'react';
import { Users, Shield, Ban, Coins, Eye, MoreHorizontal, X, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface User {
  id: string;
  full_name: string;
  username: string;
  email: string;
  contact_number: string;
  address: string;
  profile_picture: string;
  total_tokens: number;
  submitted_reports: number;
  joined_date: string;
  status: string;
  role: string;
}

interface UsersTableProps {
  users: User[];
  onSuspendUser: (userId: string, reason: string, duration: string) => void;
  onRevokeTokens: (userId: string, amount: number, reason: string) => void;
  onRefresh: () => void;
}

export default function UsersTable({ users, onSuspendUser, onRevokeTokens, onRefresh }: UsersTableProps) {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'admin' | 'branch_manager' | 'worker'>('all');
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showRevokeModal, setShowRevokeModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState<User | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [suspendDuration, setSuspendDuration] = useState('7');
  const [revokeAmount, setRevokeAmount] = useState(0);
  const [revokeReason, setRevokeReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const handleSelectAll = (checked: boolean, usersList: User[]) => {
    if (checked) {
      setSelectedUsers((prev) => [...new Set([...prev, ...usersList.map((u) => u.id)])]);
    } else {
      setSelectedUsers((prev) => prev.filter((id) => !usersList.some((u) => u.id === id)));
    }
  };

  const handleSelectUser = (userId: string, checked: boolean) => {
    if (checked) {
      setSelectedUsers((prev) => [...prev, userId]);
    } else {
      setSelectedUsers((prev) => prev.filter((id) => id !== userId));
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'suspended':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSuspendUser = (user: User) => {
    setSelectedUser(user);
    setShowSuspendModal(true);
  };

  const handleRevokeTokens = (user: User) => {
    setSelectedUser(user);
    setRevokeAmount(Math.min(100, user.total_tokens));
    setShowRevokeModal(true);
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setShowViewModal(user);
  };

  const confirmSuspend = async () => {
    if (!selectedUser) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          status: 'suspended',
          updated_at: new Date().toISOString(),
        })
        .eq('id', selectedUser.id);

      if (error) throw error;

      onSuspendUser(selectedUser.id, suspendReason, suspendDuration);
      setShowSuspendModal(false);
      setSuspendReason('');
      setSuspendDuration('7');
      showMessage('success', `User ${selectedUser.full_name} has been suspended`);
      onRefresh();
    } catch (error) {
      console.error('Error suspending user:', error);
      showMessage('error', 'Failed to suspend user');
    } finally {
      setLoading(false);
    }
  };

  const confirmRevokeTokens = async () => {
    if (!selectedUser) return;

    setLoading(true);
    try {
      const newTokenTotal = Math.max(0, selectedUser.total_tokens - revokeAmount);

      const { error } = await supabase
        .from('profiles')
        .update({
          total_tokens: newTokenTotal,
          updated_at: new Date().toISOString(),
        })
        .eq('id', selectedUser.id);

      if (error) throw error;

      onRevokeTokens(selectedUser.id, revokeAmount, revokeReason);
      setShowRevokeModal(false);
      setRevokeAmount(0);
      setRevokeReason('');
      showMessage('success', `${revokeAmount} tokens revoked from ${selectedUser.full_name}`);
      onRefresh();
    } catch (error) {
      console.error('Error revoking tokens:', error);
      showMessage('error', 'Failed to revoke tokens');
    } finally {
      setLoading(false);
    }
  };

  // Filter users based on active tab
  const filteredUsers =
    activeTab === 'all'
      ? users
      : users.filter((u) => u.role.trim().toLowerCase() === activeTab.trim().toLowerCase());

  console.log(users);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Message Banner */}
      {message && (
        <div
          className={`mx-6 mt-6 p-4 rounded-lg flex items-center ${
            message.type === 'success' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
          )}
          <span className={`text-sm font-medium ${message.type === 'success' ? 'text-green-800' : 'text-red-800'}`}>{message.text}</span>
        </div>
      )}

      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Users Management</h1>
        <button
          onClick={onRefresh}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 px-6">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {[
            { id: 'all', name: 'All Users' },
            { id: 'admin', name: 'Admins' },
            { id: 'branch_manager', name: 'Branch Managers' },
            { id: 'worker', name: 'Workers' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              aria-current={activeTab === tab.id ? 'page' : undefined}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Table */}
      <div className="p-6 overflow-x-auto">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-6 text-gray-500 italic">No users found in this category.</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={filteredUsers.length > 0 && filteredUsers.every((u) => selectedUsers.includes(u.id))}
                    onChange={(e) => handleSelectAll(e.target.checked, filteredUsers)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tokens</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reports</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={(e) => handleSelectUser(user.id, e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        {user.profile_picture ? (
                          <img className="h-10 w-10 rounded-full object-cover" src={user.profile_picture} alt={user.full_name} />
                        ) : (
                          <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                            <Users className="w-5 h-5 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.full_name}</div>
                        <div className="text-sm text-gray-500">@{user.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{user.email}</div>
                    <div className="text-sm text-gray-500">{user.contact_number}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <div className="flex items-center">
                      <Coins className="w-4 h-4 text-yellow-500 mr-1" />
                      {user.total_tokens}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{user.submitted_reports}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.status)}`}>{user.status}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{formatDate(user.joined_date)}</td>
                  <td className="px-6 py-4 text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button onClick={() => handleViewUser(user)} className="text-blue-600 hover:text-blue-900" title="View Details">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleSuspendUser(user)} className="text-red-600 hover:text-red-900" title="Suspend User">
                        <Ban className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleRevokeTokens(user)} className="text-orange-600 hover:text-orange-900" title="Revoke Tokens">
                        <Shield className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900" title="More Actions">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* View User Modal */}
      {showViewModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">User Details</h3>
                <p className="text-blue-100 mt-1">Complete user profile information</p>
              </div>
              <button onClick={() => setShowViewModal(null)}>
                <X className="w-6 h-6 text-white hover:text-gray-200 bg-white/20 rounded-full p-1 hover:bg-white/30 transition-colors" />
              </button>
            </div>
            <div className="p-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
                  {selectedUser.profile_picture ? (
                    <img src={selectedUser.profile_picture} alt={selectedUser.full_name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Users className="w-10 h-10 text-gray-400" />
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gray-900">{selectedUser.full_name}</h4>
                  <p className="text-gray-600">@{selectedUser.username}</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-2 ${getStatusColor(selectedUser.status)}`}>
                    {selectedUser.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h5>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Email</label>
                      <p className="text-gray-900">{selectedUser.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Phone</label>
                      <p className="text-gray-900">{selectedUser.contact_number || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Address</label>
                      <p className="text-gray-900">{selectedUser.address || 'Not provided'}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">Activity Statistics</h5>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Total Tokens</label>
                      <div className="flex items-center">
                        <Coins className="w-5 h-5 text-yellow-500 mr-2" />
                        <span className="text-xl font-bold text-gray-900">{selectedUser.total_tokens}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Reports Submitted</label>
                      <p className="text-xl font-bold text-gray-900">{selectedUser.submitted_reports}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Member Since</label>
                      <p className="text-gray-900">{formatDate(selectedUser.joined_date)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Suspend User Modal */}
      {showSuspendModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <h3 className="text-lg font-medium text-gray-900">Suspend User</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Suspend <strong>{selectedUser.full_name}</strong> by specifying reason and duration.
                </p>
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    placeholder="Reason for suspension"
                    value={suspendReason}
                    onChange={(e) => setSuspendReason(e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={suspendDuration}
                    onChange={(e) => setSuspendDuration(e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="1">1 day</option>
                    <option value="3">3 days</option>
                    <option value="7">7 days</option>
                    <option value="30">30 days</option>
                    <option value="permanent">Permanent</option>
                  </select>
                </div>
              </div>
              <div className="items-center px-4 py-3">
                <button
                  disabled={loading || !suspendReason}
                  onClick={confirmSuspend}
                  className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-red-700 disabled:bg-red-300"
                >
                  {loading ? 'Suspending...' : 'Suspend'}
                </button>
                <button
                  onClick={() => setShowSuspendModal(false)}
                  className="mt-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-md w-full hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Revoke Tokens Modal */}
      {showRevokeModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <h3 className="text-lg font-medium text-gray-900">Revoke Tokens</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">Revoke tokens from {selectedUser.full_name}</p>
                <div className="mt-4 space-y-3">
                  <input
                    type="number"
                    min={0}
                    max={selectedUser.total_tokens}
                    value={revokeAmount}
                    onChange={(e) => setRevokeAmount(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Reason for revoking tokens"
                    value={revokeReason}
                    onChange={(e) => setRevokeReason(e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="items-center px-4 py-3">
                <button
                  disabled={loading || revokeAmount <= 0 || revokeAmount > selectedUser.total_tokens || !revokeReason}
                  onClick={confirmRevokeTokens}
                  className="px-4 py-2 bg-orange-600 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-orange-700 disabled:bg-orange-300"
                >
                  {loading ? 'Revoking...' : 'Revoke'}
                </button>
                <button
                  onClick={() => setShowRevokeModal(false)}
                  className="mt-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-md w-full hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
