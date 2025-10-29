import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, MapPin, DollarSign, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { toast } from 'react-toastify';
import type { Service } from '../types';

const MyServicesPage = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      if (!currentUser) return;
      
      try {
        const servicesRef = collection(db, 'services');
        const q = query(servicesRef, where('providerId', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        
        const fetchedServices: Service[] = [];
        querySnapshot.forEach((doc) => {
          fetchedServices.push({ id: doc.id, ...doc.data() } as Service);
        });
        
        // Sort by creation date (newest first)
        fetchedServices.sort((a, b) => 
          new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        
        setServices(fetchedServices);
      } catch (error) {
        console.error('Error fetching services:', error);
        toast.error('Failed to load services');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [currentUser]);

  const handleDeleteService = async (serviceId: string) => {
    if (!window.confirm('Are you sure you want to delete this service? This action cannot be undone.')) {
      return;
    }
    
    try {
      await deleteDoc(doc(db, 'services', serviceId));
      setServices(services.filter(service => service.id !== serviceId));
      toast.success('Service deleted successfully');
    } catch (error) {
      console.error('Error deleting service:', error);
      toast.error('Failed to delete service');
    }
  };

  const handleToggleAvailability = async (serviceId: string, currentAvailability: boolean) => {
    try {
      const serviceRef = doc(db, 'services', serviceId);
      await updateDoc(serviceRef, {
        available: !currentAvailability,
        updatedAt: new Date().toISOString(),
      });
      
      setServices(services.map(service => 
        service.id === serviceId 
          ? { ...service, available: !currentAvailability }
          : service
      ));
      
      toast.success(`Service ${!currentAvailability ? 'activated' : 'deactivated'} successfully`);
    } catch (error) {
      console.error('Error updating service:', error);
      toast.error('Failed to update service');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">My Services</h1>
              <p className="text-xl text-gray-600">
                Manage your service listings
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/add-service')}
              className="btn-primary mt-4 md:mt-0 flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Add New Service</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="card bg-gradient-to-br from-primary-500 to-primary-700 text-white">
            <h3 className="text-sm font-medium mb-2">Total Services</h3>
            <p className="text-3xl font-bold">{services.length}</p>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-green-700 text-white">
            <h3 className="text-sm font-medium mb-2">Active Services</h3>
            <p className="text-3xl font-bold">
              {services.filter((s) => s.available).length}
            </p>
          </div>
          <div className="card bg-gradient-to-br from-yellow-500 to-yellow-700 text-white">
            <h3 className="text-sm font-medium mb-2">Total Reviews</h3>
            <p className="text-3xl font-bold">
              {services.reduce((sum, s) => sum + (s.reviews || 0), 0)}
            </p>
          </div>
        </motion.div>

        {/* Services List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card hover:shadow-xl group"
                >
                  {/* Service Image */}
                  <div className="relative h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
                    {service.image ? (
                      <img
                        src={service.image}
                        alt={service.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://via.placeholder.com/400x200/6366f1/ffffff?text=Service+Image';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}
                    {/* Availability Badge */}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          service.available
                            ? 'bg-green-500 text-white'
                            : 'bg-red-500 text-white'
                        }`}
                      >
                        {service.available ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>

                  {/* Service Info */}
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {service.name}
                      </h3>
                      <p className="text-sm text-primary-600 font-medium">
                        {service.category}
                      </p>
                    </div>

                    <p className="text-gray-600 text-sm line-clamp-2">
                      {service.description}
                    </p>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <DollarSign className="h-4 w-4 text-primary-600" />
                        <span>{service.price}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4 text-primary-600" />
                        <span>{service.location}</span>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center space-x-2 pt-2 border-t border-gray-200">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(service.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                            />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {service.rating.toFixed(1)} ({service.reviews} reviews)
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-3 gap-2 pt-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleToggleAvailability(service.id, service.available)}
                        className="btn-secondary py-2 text-sm flex items-center justify-center"
                        title={service.available ? 'Deactivate' : 'Activate'}
                      >
                        {service.available ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(`/edit-service/${service.id}`)}
                        className="btn-secondary py-2 text-sm flex items-center justify-center"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteService(service.id)}
                        className="bg-red-100 text-red-600 hover:bg-red-200 py-2 rounded-lg text-sm flex items-center justify-center transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <Plus className="h-24 w-24 mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No services yet
              </h3>
              <p className="text-gray-500 mb-6">
                Start by adding your first service
              </p>
              <button
                onClick={() => navigate('/add-service')}
                className="btn-primary"
              >
                Add Service
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MyServicesPage;
