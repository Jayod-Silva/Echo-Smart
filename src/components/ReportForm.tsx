import React, { useState, useEffect } from 'react';
import { X, Upload, MapPin, AlertCircle, Loader2 } from 'lucide-react';
import { MapPosition, WasteReport } from '../types';
import { getLocationInfo } from '../services/locationService';
import { createReport, uploadImage } from '../services/reportService';

interface ReportFormProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPosition: MapPosition | null;
  onReportSubmitted: (report: WasteReport) => void;
}

const wasteTypes = [
  { value: 'plastic', label: 'Plastic Waste' },
  { value: 'organic', label: 'Organic Waste' },
  { value: 'electronic', label: 'Electronic Waste' },
  { value: 'metal', label: 'Metal Waste' },
  { value: 'glass', label: 'Glass Waste' },
  { value: 'paper', label: 'Paper Waste' },
  { value: 'textile', label: 'Textile Waste' },
  { value: 'hazardous', label: 'Hazardous Waste' },
  { value: 'construction', label: 'Construction Waste' },
  { value: 'other', label: 'Other' },
];

const ReportForm: React.FC<ReportFormProps> = ({
  isOpen,
  onClose,
  selectedPosition,
  onReportSubmitted
}) => {
  const [formData, setFormData] = useState({
    title: '',
    wasteType: '',
    location: '',
    district: '',
    description: '',
  });
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (selectedPosition) {
      setIsLoadingLocation(true);
      getLocationInfo(selectedPosition.lat, selectedPosition.lng)
        .then(locationInfo => {
          setFormData(prev => ({
            ...prev,
            location: locationInfo.address,
            district: locationInfo.district,
          }));
        })
        .catch(() => {
          setFormData(prev => ({
            ...prev,
            location: `${selectedPosition.lat.toFixed(6)}, ${selectedPosition.lng.toFixed(6)}`,
            district: 'Unknown District',
          }));
        })
        .finally(() => setIsLoadingLocation(false));
    }
  }, [selectedPosition]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (images.length + files.length > 3) {
      setErrors(prev => ({ ...prev, images: 'Maximum 3 images allowed' }));
      return;
    }
    const newImages = [...images, ...files];
    setImages(newImages);

    const newPreviews = [...imagePreviews];
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        newPreviews.push(e.target?.result as string);
        setImagePreviews([...newPreviews]);
      };
      reader.readAsDataURL(file);
    });

    if (errors.images) setErrors(prev => ({ ...prev, images: '' }));
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'Please provide a title';
    if (!formData.wasteType) newErrors.wasteType = 'Please select a waste type';
    if (!formData.location) newErrors.location = 'Please select a location on the map';
    if (!formData.description.trim()) newErrors.description = 'Please provide a description';
    if (images.length === 0) newErrors.images = 'Please upload at least one image';
    if (!selectedPosition) newErrors.location = 'Please select a location on the map';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !selectedPosition) return;

    setIsSubmitting(true);
    try {
      const imageUrls = await Promise.all(images.map(image => uploadImage(image)));
      const reportData = {
        title: formData.title.trim(),
        waste_type: formData.wasteType,
        location: formData.location,
        district: formData.district,
        latitude: selectedPosition.lat,
        longitude: selectedPosition.lng,
        description: formData.description.trim(),
        images: imageUrls,
        status: 'pending' as const,
      };
      const newReport = await createReport(reportData);
      onReportSubmitted(newReport);

      setFormData({
        title: '',
        wasteType: '',
        location: '',
        district: '',
        description: '',
      });
      setImages([]);
      setImagePreviews([]);
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Error submitting report:', error);
      setErrors({ submit: 'Failed to submit report. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4 py-6 sm:px-6 sm:py-10">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md sm:max-w-lg md:max-w-xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Report Waste</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
              Report Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Give your report a descriptive title"
              className={`w-full px-3 py-2 sm:py-3 sm:px-4 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.title}
              </p>
            )}
          </div>

          {/* Waste Type */}
          <div>
            <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
              Waste Type *
            </label>
            <select
              name="wasteType"
              value={formData.wasteType}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 sm:py-3 sm:px-4 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                errors.wasteType ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select waste type</option>
              {wasteTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            {errors.wasteType && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.wasteType}
              </p>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
              Location *
            </label>
            <div className="relative">
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Click on the map to select location"
                className={`w-full px-3 py-2 pl-10 border rounded-lg bg-gray-50 ${
                  errors.location ? 'border-red-500' : 'border-gray-300'
                }`}
                readOnly
              />
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              {isLoadingLocation && (
                <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 animate-spin" />
              )}
            </div>
            {formData.district && (
              <p className="mt-1 text-sm text-gray-600">District: {formData.district}</p>
            )}
            {errors.location && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.location}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the waste issue in detail..."
              rows={4}
              className={`w-full px-3 py-2 sm:py-3 sm:px-4 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.description}
              </p>
            )}
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
              Upload Images * (Max 3)
            </label>
            <div className="space-y-3">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
                disabled={images.length >= 3}
              />
              <label
                htmlFor="image-upload"
                className={`flex items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                  images.length >= 3 
                    ? 'border-gray-200 bg-gray-50 cursor-not-allowed' 
                    : 'border-gray-300 hover:border-emerald-400 hover:bg-emerald-50'
                }`}
              >
                <div className="text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {images.length >= 3 ? 'Maximum images reached' : 'Click to upload images'}
                  </p>
                </div>
              </label>

              {imagePreviews.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg border border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {errors.images && (
              <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.images}
              </p>
            )}
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.submit}
              </p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !selectedPosition}
            className="w-full bg-emerald-600 text-white py-3 sm:py-4 rounded-lg text-base sm:text-lg hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting Report...
              </>
            ) : (
              'Submit Report'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportForm;
