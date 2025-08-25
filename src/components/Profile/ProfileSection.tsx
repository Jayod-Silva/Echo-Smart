import React, { useState } from 'react';
import { User } from '../../types';
import { Camera, Upload, X } from 'lucide-react';
import { apiService } from '../../services/api';
import { useUserProfileContext } from '../../context/UserProfileContext'; 

interface ProfileSectionProps {
  user: User;
  onProfilePictureUpdate: (newImageUrl: string) => void;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ user, onProfilePictureUpdate }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { refreshProfile } = useUserProfileContext(); 

  const DEFAULT_PROFILE_IMAGE = '/images/profile.jpg';

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
      const newImageUrl = await apiService.updateProfilePicture(selectedFile);

      onProfilePictureUpdate(newImageUrl); 

      await refreshProfile(); 

      setShowUploadModal(false);
      setSelectedFile(null);
      setPreviewUrl(null);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    setShowUploadModal(false);
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  return (
    <>
      {/* Profile Picture - Positioned to overlap header */}
      <div className="flex justify-center">
        <div className="relative -mt-20">
          <div className="w-[180px] h-[180px] rounded-full border-4 border-white shadow-2xl overflow-hidden bg-white">
           <img 
              src={user.profilePicture && user.profilePicture.trim() !== '' ? user.profilePicture : DEFAULT_PROFILE_IMAGE}
              alt="Profile"
              className="w-full h-full object-cover"
              onError={e => { (e.target as HTMLImageElement).src = DEFAULT_PROFILE_IMAGE; }}
            />
          </div>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="absolute bottom-2 right-2 bg-gradient-to-l from-[#07829d] to-[#04865e] hover:from-[#0f8f6f] hover:to-[#138a8a] text-white p-3 rounded-full transition-all duration-300 shadow-lg border-2 border-white"
          >
            <Camera className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-200 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Update Profile Picture</h3>
              <button 
                onClick={handleCancel}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Preview */}
              {previewUrl && (
                <div className="text-center">
                  <img 
                    src={previewUrl}
                    alt="Preview"
                    className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-gray-200"
                  />
                </div>
              )}

              {/* File Input */}
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-[#11a37f] transition-colors duration-300">
                <input 
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="profile-picture-input"
                />
                <label 
                  htmlFor="profile-picture-input"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <Upload className="h-10 w-10 text-gray-400 mb-3" />
                  <span className="text-gray-600 font-medium">Click to upload a new photo</span>
                  <span className="text-sm text-gray-500 mt-2">PNG, JPG, GIF up to 5MB</span>
                </label>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button 
                  onClick={handleCancel}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors duration-200 font-medium"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleUpload}
                  disabled={!selectedFile || isUploading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#11a37f] to-[#159d9d] text-white rounded-xl hover:from-[#0f8f6f] hover:to-[#138a8a] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 font-medium"
                >
                  {isUploading ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileSection;
