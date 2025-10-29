import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, DollarSign, MapPin, Clock, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { toast } from 'react-toastify';
import { categories } from '../data/services';

const EditServicePage = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { serviceId } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetchingService, setFetchingService] = useState(true);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    location: '',
    serviceArea: '',
    experience: '',
    image: '',
  });

  // Fetch existing service data
  useEffect(() => {
    const fetchService = async () => {
      if (!serviceId || !currentUser) return;

      try {
        const serviceDoc = await getDoc(doc(db, 'services', serviceId));
        
        if (!serviceDoc.exists()) {
          toast.error('Service not found');
          navigate('/my-services');
          return;
        }

        const serviceData = serviceDoc.data();
        
        // Check if current user owns this service
        if (serviceData.providerId !== currentUser.uid) {
          toast.error('You do not have permission to edit this service');
          navigate('/my-services');
          return;
        }

        // Populate form with existing data
        setFormData({
          name: serviceData.name || '',
          category: serviceData.category || '',
          description: serviceData.description || '',
          price: serviceData.price || '',
          location: serviceData.location || '',
          serviceArea: serviceData.serviceArea || '',
          experience: serviceData.experience || '',
          image: serviceData.image || '',
        });
      } catch (error) {
        console.error('Error fetching service:', error);
        toast.error('Failed to load service');
        navigate('/my-services');
      } finally {
        setFetchingService(false);
      }
    };

    fetchService();
  }, [serviceId, currentUser, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser || !serviceId) {
      toast.error('Please login to update service');
      return;
    }

    setLoading(true);

    try {
      const serviceRef = doc(db, 'services', serviceId);
      
      await updateDoc(serviceRef, {
        ...formData,
        updatedAt: new Date().toISOString(),
      });

      toast.success('Service updated successfully!');
      navigate('/my-services');
    } catch (error: any) {
      console.error('Error updating service:', error);
      toast.error(error.message || 'Failed to update service. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (fetchingService) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/my-services')}
          className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to My Services</span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Edit Service</h1>
            <p className="text-lg sm:text-xl text-gray-600">
              Update your service information
            </p>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Service Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Service Name *
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Professional Electrician"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.filter(cat => cat !== 'All').map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your service in detail..."
                  rows={4}
                  className="input-field"
                  required
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price Range *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="e.g., ₹500-1,500 or ₹500/hr"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Location *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g., Mumbai, Maharashtra"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              {/* Service Area */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Service Area
                </label>
                <input
                  type="text"
                  name="serviceArea"
                  value={formData.serviceArea}
                  onChange={handleChange}
                  placeholder="e.g., Mumbai and surrounding areas (50km radius)"
                  className="input-field"
                />
              </div>

              {/* Experience */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Years of Experience
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="e.g., 5+ years"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Service Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  className="input-field"
                  required
                />
                <p className="mt-0.5 text-xs text-gray-500">
                  Provide a URL to an image that represents your service
                </p>
                {formData.image && (
                  <div className="mt-2">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://via.placeholder.com/400x200/6366f1/ffffff?text=Invalid+Image+URL';
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/my-services')}
                  className="btn-secondary flex-1"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1 flex items-center justify-center"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="spinner-small mr-2"></div>
                      Updating...
                    </>
                  ) : (
                    'Update Service'
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EditServicePage;
