# 🚀 HomeCo Setup Guide

## Step-by-Step Installation Instructions

### 1. Prerequisites
Make sure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)

### 2. Clone the Repository
```bash
git clone <your-repository-url>
cd homeco
```

### 3. Install Dependencies
```bash
npm install --legacy-peer-deps
```
> Note: We use `--legacy-peer-deps` due to React 19 compatibility with some packages

### 4. Firebase Setup

#### 4.1 Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `homeco` (or your preferred name)
4. Disable Google Analytics (optional)
5. Click "Create Project"

#### 4.2 Enable Authentication
1. In Firebase Console, go to **Build → Authentication**
2. Click "Get Started"
3. Enable **Email/Password** sign-in method
4. Enable **Google** sign-in method (optional but recommended)
   - Add your email as the support email
   - Save

#### 4.3 Create Firestore Database
1. In Firebase Console, go to **Build → Firestore Database**
2. Click "Create Database"
3. Select "Start in test mode" (for development)
4. Choose your preferred location
5. Click "Enable"

#### 4.4 Get Firebase Configuration
1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon `</>`
4. Register app with nickname: "HomeCo Web"
5. Copy the `firebaseConfig` object

#### 4.5 Configure Environment Variables
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and paste your Firebase config values

Alternatively, update `src/firebase/config.ts` directly:
```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 5. Start Development Server
```bash
npm run dev
```

The app will open at: `http://localhost:5173` (locally).

When you deploy to Render, your site will be available at the Render URL
(for example `https://your-app.onrender.com`). Be sure to add the project's
VITE_* environment variables in the Render service settings so Firebase and
other config values work in production.

### 6. Test the Application

#### Test Authentication:
1. Click "Sign Up" in the navbar
2. Register with email/password
3. Or use Google Sign-In
4. After login, you'll be redirected to the dashboard

#### Test Service Booking:
1. Browse services on the homepage or services page
2. Click "Book Now" on any service
3. Fill in the booking form:
   - Select a date
   - Choose a time slot
   - Enter your location
   - Describe your problem
4. Click "Confirm Booking"
5. View your booking in the dashboard

### 7. Build for Production
```bash
npm run build
```

The production build will be in the `dist/` folder.

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Update these values
        600: '#your-color',
        700: '#your-darker-color',
      }
    }
  }
}
```

### Add New Services
Edit `src/data/services.ts` and add your service:
```typescript
{
  id: '10',
  name: 'Your Service',
  description: 'Service description',
  category: 'Category Name',
  image: 'https://your-image-url.jpg',
  rating: 4.8,
  reviews: 100,
  price: '$50-150',
  available: true,
}
```

### Modify Firestore Rules (Production)
Go to Firestore → Rules and update:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /bookings/{booking} {
      allow read, write: if request.auth != null 
        && request.auth.uid == resource.data.userId;
    }
    match /services/{service} {
      allow read: if true;
      allow write: if request.auth != null 
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

## 🐛 Troubleshooting

### Issue: "Module not found" errors
**Solution**: Run `npm install --legacy-peer-deps` again

### Issue: Firebase authentication not working
**Solution**: 
1. Check if Firebase config is correct in `src/firebase/config.ts`
2. Verify Authentication methods are enabled in Firebase Console
3. Make sure domain is authorized in Firebase Authentication settings

### Issue: CSS not loading
**Solution**: 
1. Check if Tailwind CSS is properly configured
2. Run `npm run dev` again
3. Clear browser cache

### Issue: Build fails
**Solution**: 
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install --legacy-peer-deps` again
3. Try `npm run build` again

## 📝 Next Steps

1. **Set up Firestore Collections**:
   - Create `bookings` collection
   - Create `users` collection
   - Create `services` collection

2. **Implement Real Firestore Operations**:
   - Replace mock data in components
   - Add CRUD operations for bookings
   - Implement real-time updates

3. **Add Admin Dashboard** (Optional):
   - Create admin panel
   - Add service management
   - View all bookings

4. **Deploy Application**:
   - Deploy to Vercel, Netlify, or Firebase Hosting
   - Set up environment variables in hosting platform
   - Configure custom domain

## 🎯 Features to Add

- [ ] Payment integration (Stripe/PayPal)
- [ ] Real-time notifications
- [ ] Service provider profiles
- [ ] Review and rating system
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Location-based service filtering (Google Maps API)
- [ ] Admin dashboard
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)

## 📚 Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vite Documentation](https://vitejs.dev/)

## 💡 Support

For issues or questions:
- Create an issue in the repository
- Email: support@homeco.com
- Documentation: Check README.md

---

**Happy Coding! 🎉**
