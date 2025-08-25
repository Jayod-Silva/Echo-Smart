import React, { useState } from 'react';
import { User, EditProfileData } from '../../types';
import { Edit3, Save, X, Eye, EyeOff } from 'lucide-react';
import { apiService } from '../../services/api';

interface ProfileEditProps {
  user: User;
  onProfileUpdate: (updatedUser: User) => void;
}

const ProfileEdit: React.FC<ProfileEditProps> = ({ user, onProfileUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState<EditProfileData>({
    username: user.username,
    full_name: user.full_name || '',
    email: user.email,
    password: '',
    contactNumber: user.contactNumber,
    address: user.address
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const cleanedFormData = { ...formData };
      if (!cleanedFormData.password) {
        delete cleanedFormData.password;
      }

      const updatedUser = await apiService.updateUser(cleanedFormData);
      onProfileUpdate(updatedUser);
      setIsEditing(false);
    } catch (error) {
      console.error('Update failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      username: user.username,
      full_name: user.full_name || '',
      email: user.email,
      password: '',
      contactNumber: user.contactNumber,
      address: user.address
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Profile Details</h3>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-l from-[#07829d] to-[#04865e] text-white rounded-xl hover:from-[#0f8f6f] hover:to-[#138a8a] transition-all duration-300 font-medium"
          >
            <Edit3 className="h-4 w-4" />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#11a37f] to-[#159d9d] text-white rounded-xl hover:from-[#0f8f6f] hover:to-[#138a8a] disabled:bg-gray-400 transition-all duration-300"
            >
              <Save className="h-4 w-4" />
              {isLoading ? 'Saving...' : 'Save'}
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
          {isEditing ? (
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl"
              required
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 rounded-xl">{user.username}</div>
          )}
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          {isEditing ? (
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl"
              required
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 rounded-xl">{user.full_name}</div>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          {isEditing ? (
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl"
              required
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 rounded-xl">{user.email}</div>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
          {isEditing ? (
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 pr-12 bg-gray-50 border border-gray-300 rounded-xl"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          ) : (
            <div className="px-4 py-3 bg-gray-50 rounded-xl">••••••••</div>
          )}
        </div>

        {/* Contact Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
          {isEditing ? (
            <input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl"
              required
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 rounded-xl">{user.contactNumber}</div>
          )}
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
          {isEditing ? (
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl"
              required
            />
          ) : (
            <div className="px-4 py-3 bg-gray-50 rounded-xl">{user.address}</div>
          )}
        </div>
      </form>
    </div>
  );
};

export default ProfileEdit;
