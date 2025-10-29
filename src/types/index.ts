export interface Service {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  price: string;
  available: boolean;
  providerId?: string;
  providerName?: string;
  providerEmail?: string;
  providerPhone?: string;
  location?: string;
  serviceArea?: string;
  experience?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  userId: string;
  userName: string;
  userEmail: string;
  date: string;
  timeSlot: string;
  problem: string;
  location: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  phoneNumber?: string;
  photoURL?: string;
  role: 'user' | 'provider' | 'admin';
  createdAt?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phoneNumber: string;
  photoURL?: string;
  role: 'user' | 'provider' | 'admin';
  createdAt: string;
  updatedAt?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}
