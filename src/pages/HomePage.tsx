import { motion } from 'framer-motion';
import { Search, CheckCircle, Calendar, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/services?search=${searchQuery}&location=${location}`);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section - Modern & Trendy */}
      <section className="relative bg-white overflow-hidden min-h-[90vh] flex items-center">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[800px] h-[800px] bg-gradient-to-br from-primary-100/40 to-purple-100/40 rounded-full blur-3xl opacity-70"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] bg-gradient-to-tr from-blue-100/40 to-teal-100/40 rounded-full blur-3xl opacity-70"></div>

          <motion.div
            animate={{
              y: [0, 30, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 right-1/3 w-64 h-64 bg-yellow-100/30 rounded-full blur-2xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8 text-center lg:text-left z-10"
            >


              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-5xl md:text-7xl font-extrabold leading-tight text-gray-900 tracking-tight"
              >
                Simplify Your
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
                  Home Living
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0"
              >
                Connect with verified professionals for all your home maintenance needs. Fast, reliable, and secure.
              </motion.p>

              {/* Search Bar - Integrated in Hero Left */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="pt-4"
              >
                <form onSubmit={handleSearch} className="relative max-w-md mx-auto lg:mx-0">
                  <div className="flex items-center bg-white rounded-full shadow-xl border border-gray-100 p-2 transform transition-all hover:scale-[1.02]">
                    <div className="pl-4 text-gray-400">
                      <Search className="h-6 w-6" />
                    </div>
                    <input
                      type="text"
                      placeholder="What do you need help with?"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-4 py-3 outline-none text-gray-800 placeholder-gray-400 bg-transparent text-lg"
                    />
                    <button
                      type="submit"
                      className="bg-primary-600 hover:bg-primary-700 text-white rounded-full p-3 transition-colors shadow-lg"
                    >
                      <ArrowRight className="h-6 w-6" />
                    </button>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3 justify-center lg:justify-start text-sm text-gray-500">
                    <span className="hidden sm:inline">Popular:</span>
                    <button type="button" onClick={() => navigate('/services?category=Cleaning')} className="hover:text-primary-600 underline">Cleaning</button>
                    <button type="button" onClick={() => navigate('/services?category=Plumbing')} className="hover:text-primary-600 underline">Plumbing</button>
                    <button type="button" onClick={() => navigate('/services?category=Electrical')} className="hover:text-primary-600 underline">Electrical</button>
                  </div>
                </form>
              </motion.div>


            </motion.div>

            {/* Right Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block z-10"
            >
              <div className="relative">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-20"
                >
                  <img
                    src="/hero-modern.png"
                    alt="Modern Home Services"
                    className="w-full h-auto drop-shadow-2xl rounded-2xl"
                  />
                </motion.div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, 15, 0], x: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl z-30 flex items-center gap-3 animate-float"
                >
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Verified Pro</p>
                    <p className="text-xs text-gray-500">Background Checked</p>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -15, 0], x: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-5 -left-10 bg-white p-4 rounded-2xl shadow-xl z-30 flex items-center gap-3"
                >
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">Easy Booking</p>
                    <p className="text-xs text-gray-500">Schedule in seconds</p>
                  </div>
                </motion.div>

                {/* Decorative blob behind */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-200 to-purple-200 rounded-full blur-3xl opacity-50 transform scale-110 -z-10"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Popular Services
            </h2>
            <p className="text-xl text-gray-600">
              Browse our most requested home services
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.slice(0, 6).map((service, index) => (
              <ServiceCard key={service.id} service={service} delay={index * 0.1} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <button
              onClick={() => navigate('/services')}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>View All Services</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Book your service in three simple steps
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            <motion.div variants={item} className="text-center">
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Search Service</h3>
              <p className="text-gray-600">
                Find the perfect service provider for your needs from our trusted network
              </p>
            </motion.div>

            <motion.div variants={item} className="text-center">
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Book Appointment</h3>
              <p className="text-gray-600">
                Choose your preferred date and time slot that works best for you
              </p>
            </motion.div>

            <motion.div variants={item} className="text-center">
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-12 w-12 text-primary-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Get It Done</h3>
              <p className="text-gray-600">
                Professional service provider arrives at your doorstep on time
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust HomeCo for their home service needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/signup')}
                className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-colors"
              >
                Sign Up Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/services')}
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-bold py-4 px-8 rounded-lg transition-colors"
              >
                Browse Services
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
