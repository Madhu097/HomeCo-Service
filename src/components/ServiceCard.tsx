import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, ImageOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  delay?: number;
}

const ServiceCard = ({ service, delay = 0 }: ServiceCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="card group cursor-pointer overflow-hidden"
    >
      <div className="relative overflow-hidden rounded-lg mb-4 bg-gray-100">
        {!imageError ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200 animate-pulse">
                <div className="text-gray-400">Loading...</div>
              </div>
            )}
            <img
              src={service.image}
              alt={service.name}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="w-full h-48 flex items-center justify-center bg-gray-200">
            <div className="text-center text-gray-400">
              <ImageOff className="h-12 w-12 mx-auto mb-2" />
              <p className="text-xs">Image not available</p>
            </div>
          </div>
        )}
        <div className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full shadow-md">
          <span className="text-sm font-semibold text-primary-600">{service.category}</span>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors">
          {service.name}
        </h3>
        
        <p className="text-gray-600 text-sm line-clamp-2">{service.description}</p>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-700">{service.rating}</span>
            <span className="text-sm text-gray-500">({service.reviews})</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-500">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">Available</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <p className="text-sm text-gray-500">Starting from</p>
            <p className="text-lg font-bold text-primary-600">{service.price}</p>
          </div>
          <Link 
            to={`/booking/${service.id}`}
            className="inline-block"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary touch-manipulation"
            >
              Book Now
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
