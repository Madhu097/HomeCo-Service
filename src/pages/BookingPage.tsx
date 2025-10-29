import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, FileText, ArrowLeft, CheckCircle } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useAuth } from '../context/AuthContext';
import { services as defaultServices } from '../data/services';
import { toast } from 'react-toastify';
import { collection, addDoc, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import type { Booking, Service } from '../types';

const BookingPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  
  const [service, setService] = useState<Service | null>(null);
  const [serviceLoading, setServiceLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [problem, setProblem] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [checkingSlots, setCheckingSlots] = useState(false);

  // Fetch service data
  useEffect(() => {
    const fetchService = async () => {
      if (!serviceId) {
        console.log('No serviceId provided');
        setServiceLoading(false);
        return;
      }

      console.log('Fetching service with ID:', serviceId);
      setServiceLoading(true);

      try {
        // First, check in default services
        const defaultService = defaultServices.find((s) => s.id === serviceId);
        
        if (defaultService) {
          console.log('Service found in defaults:', defaultService.name);
          setService(defaultService);
          setServiceLoading(false);
          return;
        }

        console.log('Service not in defaults, checking Firestore...');
        // If not found in defaults, check Firestore
        const serviceDoc = await getDoc(doc(db, 'services', serviceId));
        
        if (serviceDoc.exists()) {
          const firestoreService = { id: serviceDoc.id, ...serviceDoc.data() } as Service;
          console.log('Service found in Firestore:', firestoreService.name);
          setService(firestoreService);
        } else {
          console.log('Service not found in Firestore');
          setService(null);
        }
      } catch (error) {
        console.error('Error fetching service:', error);
        toast.error('Failed to load service. Please try again.');
        setService(null);
      } finally {
        setServiceLoading(false);
      }
    };

    fetchService();
  }, [serviceId]);

  // Check booked slots when date changes
  useEffect(() => {
    const checkBookedSlots = async () => {
      if (!selectedDate || !service) return;
      
      setCheckingSlots(true);
      try {
        const dateString = selectedDate.toISOString().split('T')[0];
        const bookingsRef = collection(db, 'bookings');
        const q = query(
          bookingsRef,
          where('serviceId', '==', service.id),
          where('date', '==', dateString),
          where('status', 'in', ['pending', 'confirmed'])
        );
        
        const querySnapshot = await getDocs(q);
        const booked: string[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.timeSlot) {
            booked.push(data.timeSlot);
          }
        });
        
        setBookedSlots(booked);
      } catch (error) {
        console.error('Error checking slots:', error);
      } finally {
        setCheckingSlots(false);
      }
    };

    checkBookedSlots();
  }, [selectedDate, service]);

  // All available time slots
  const allTimeSlots = [
    '9:00 AM - 11:00 AM',
    '11:00 AM - 1:00 PM',
    '2:00 PM - 4:00 PM',
    '4:00 PM - 6:00 PM',
    '6:00 PM - 8:00 PM',
  ];

  // Conditional returns after all hooks
  if (serviceLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="mb-6">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">⚠️</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Service Not Found</h2>
            <p className="text-gray-600 mb-2">
              We couldn't find the service you're looking for.
            </p>
            <p className="text-sm text-gray-500">
              Service ID: {serviceId || 'Not provided'}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onClick={() => window.location.reload()} 
              className="btn-secondary"
            >
              Try Again
            </button>
            <button 
              onClick={() => navigate('/services')} 
              className="btn-primary"
            >
              Back to Services
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate || !selectedTimeSlot || !problem || !location) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!currentUser) {
      toast.error('Please login to book a service');
      navigate('/login');
      return;
    }

    setLoading(true);

    try {
      // Create booking object
      const bookingData: Omit<Booking, 'id'> = {
        serviceId: service.id,
        serviceName: service.name,
        userId: currentUser.uid,
        userName: userProfile?.displayName || currentUser.displayName || 'User',
        userEmail: currentUser.email || '',
        date: selectedDate.toISOString().split('T')[0],
        timeSlot: selectedTimeSlot,
        problem,
        location,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      // Save to Firestore
      const bookingsRef = collection(db, 'bookings');
      await addDoc(bookingsRef, bookingData);
      
      toast.success('Booking confirmed! Redirecting to dashboard...');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error: any) {
      console.error('Error creating booking:', error);
      toast.error(error.message || 'Failed to create booking. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-6 sm:mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Service Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="card lg:sticky lg:top-24">
              <img
                src={service.image}
                alt={service.name}
                loading="lazy"
                decoding="async"
                className="w-full h-48 object-cover rounded-lg mb-4"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/400x200/6366f1/ffffff?text=Service+Image';
                }}
              />
              <h2 className="text-2xl sm:text-2xl font-bold text-gray-900 mb-2">{service.name}</h2>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <span className="text-sm text-gray-500">Starting from</span>
                <span className="text-xl font-bold text-primary-600">{service.price}</span>
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="card">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">Book Your Service</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Date Selection */}
                <div className="relative z-[100]">
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                    <Calendar className="h-5 w-5 text-primary-600" />
                    <span>Select Date</span>
                  </label>
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date: Date | null) => setSelectedDate(date)}
                    minDate={new Date()}
                    dateFormat="MMMM d, yyyy"
                    placeholderText="Click to choose a date"
                    className="input-field w-full"
                    calendarClassName="custom-calendar"
                    showPopperArrow={false}
                    required
                  />
                </div>

                {/* Time Slot Selection */}
                <div>
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                    <Clock className="h-5 w-5 text-primary-600" />
                    <span>Select Time Slot</span>
                  </label>
                  {checkingSlots ? (
                    <div className="text-center py-8">
                      <div className="spinner mx-auto mb-3"></div>
                      <p className="text-sm text-gray-500">Checking availability...</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {allTimeSlots.map((slotTime) => {
                        const isBooked = bookedSlots.includes(slotTime);
                        const isSelected = selectedTimeSlot === slotTime;
                        
                        return (
                          <motion.button
                            key={slotTime}
                            type="button"
                            whileHover={!isBooked ? { scale: 1.02 } : {}}
                            whileTap={!isBooked ? { scale: 0.98 } : {}}
                            onClick={() => !isBooked && setSelectedTimeSlot(slotTime)}
                            disabled={isBooked}
                            className={`p-4 rounded-lg border-2 transition-all text-left ${
                              isSelected
                                ? 'border-primary-600 bg-primary-50 shadow-md'
                                : isBooked
                                ? 'border-red-200 bg-red-50 cursor-not-allowed opacity-60'
                                : 'border-gray-300 hover:border-primary-300 hover:shadow-sm'
                            }`}
                          >
                            <p className="font-medium text-gray-900">{slotTime}</p>
                            <p className={`text-xs mt-1 font-semibold ${
                              isBooked ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {isBooked ? '🔒 Booked' : '✓ Available'}
                            </p>
                          </motion.button>
                        );
                      })}
                    </div>
                  )}
                  {!selectedDate && (
                    <p className="text-sm text-gray-500 mt-2">Please select a date first to see available time slots</p>
                  )}
                </div>

                {/* Location */}
                <div>
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                    <MapPin className="h-5 w-5 text-primary-600" />
                    <span>Service Location</span>
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter your full address"
                    className="input-field"
                    required
                  />
                </div>

                {/* Problem Description */}
                <div>
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                    <FileText className="h-5 w-5 text-primary-600" />
                    <span>Describe Your Problem</span>
                  </label>
                  <textarea
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="Please provide details about the service you need..."
                    rows={5}
                    className="input-field resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="spinner-small"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      <span>Confirm Booking</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
