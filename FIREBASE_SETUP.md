# 🔥 Firebase Configuration Guide

## Quick Firebase Setup (5 minutes)

### Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project" or "Create a project"
3. Enter project name: **homeco-app** (or your choice)
4. Click Continue
5. Disable Google Analytics (optional for development)
6. Click "Create project"
7. Wait for setup to complete

### Step 2: Enable Authentication
1. In left sidebar, click **Build → Authentication**
2. Click "Get started" button
3. Click on **Email/Password** provider
   - Toggle the first switch to enable
   - Click "Save"
4. Click on **Google** provider (recommended)
   - Toggle to enable
   - Enter support email: your-email@gmail.com
   - Click "Save"

### Step 3: Create Firestore Database
1. In left sidebar, click **Build → Firestore Database**
2. Click "Create database" button
3. Select "Start in **test mode**" (for development)
4. Choose your location (closest to your users)
5. Click "Enable"

### Step 4: Get Firebase Config
1. Click the gear icon ⚙️ (Project Settings)
2. Scroll down to "Your apps" section
3. Click the web icon **</>** to add a web app
4. Enter app nickname: **HomeCo Web**
5. Don't check "Firebase Hosting"
6. Click "Register app"
7. Copy the `firebaseConfig` object

### Step 5: Add Config to Your Project

**Option A: Using Environment Variables (Recommended)**
1. Create `.env` file in project root:
```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=homeco-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=homeco-app
VITE_FIREBASE_STORAGE_BUCKET=homeco-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

2. Update `src/firebase/config.ts`:
```typescript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
```

**Option B: Direct Configuration**
Update `src/firebase/config.ts` directly:
```typescript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "homeco-app.firebaseapp.com",
  projectId: "homeco-app",
  storageBucket: "homeco-app.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

### Step 6: Set Firestore Security Rules (Important!)

1. Go to **Firestore Database → Rules**
2. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Bookings: Users can read/write only their own bookings
    match /bookings/{booking} {
      allow read: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    // Services: Anyone can read, only admins can write
    match /services/{service} {
      allow read: if true;
      allow write: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Users: Users can read/write only their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click "Publish"

### Step 7: Initialize Firestore Collections

You can create these collections manually or they'll be created automatically when data is written:

**bookings** collection:
```javascript
{
  id: string,
  serviceId: string,
  serviceName: string,
  userId: string,
  userName: string,
  userEmail: string,
  date: string,
  timeSlot: string,
  problem: string,
  location: string,
  status: "pending" | "confirmed" | "completed" | "cancelled",
  createdAt: timestamp
}
```

**services** collection:
```javascript
{
  id: string,
  name: string,
  description: string,
  category: string,
  image: string,
  rating: number,
  reviews: number,
  price: string,
  available: boolean
}
```

**users** collection:
```javascript
{
  uid: string,
  email: string,
  displayName: string,
  role: "user" | "admin",
  createdAt: timestamp
}
```

### Step 8: Test Your Setup
1. Restart your dev server: `npm run dev`npm
2. Open the app locally at `http://localhost:5173`.

  When deploying to Render (or any hosting provider) use your Render app URL instead
  (for example: `https://your-app.onrender.com`). Also make sure to set the
  required VITE_* environment variables in the Render dashboard so Firebase is
  configured correctly in production.
3. Click "Sign Up"
4. Register a new account
5. If successful, you'll be redirected to the dashboard!

## 🔐 Security Best Practices

1. **Never commit `.env` files** - Already in `.gitignore`
2. **Use environment variables in production**
3. **Enable App Check** for production (prevents API abuse)
4. **Review Firestore rules** before deploying
5. **Set up budget alerts** in Firebase Console

## 🚀 Production Checklist

Before deploying to production:

- [ ] Change Firestore rules from "test mode" to production rules
- [ ] Enable Firebase App Check
- [ ] Set up Firebase Authentication email templates
- [ ] Configure authorized domains in Firebase Auth
- [ ] Set up Firebase Hosting (optional)
- [ ] Enable Firebase Analytics (optional)
- [ ] Set up error monitoring (Firebase Crashlytics)
- [ ] Configure backup schedule for Firestore

## 📊 Firebase Features to Explore

- **Cloud Functions**: Server-side logic (e.g., send emails on booking)
- **Cloud Storage**: Store user uploads, service images
- **Firebase Analytics**: Track user behavior
- **Cloud Messaging**: Push notifications
- **Remote Config**: Feature flags
- **Performance Monitoring**: Track app performance

## 🆘 Common Issues

**Issue**: "Firebase: Error (auth/configuration-not-found)"
- Solution: Check if Authentication is enabled in Firebase Console

**Issue**: "Missing or insufficient permissions"
- Solution: Check Firestore rules, ensure user is authenticated

**Issue**: "Firebase: Error (auth/unauthorized-domain)"
- Solution: Add your domain to authorized domains in Firebase Auth settings

**Issue**: API Key exposed warning
- Solution: This is normal for Firebase web apps. The key is meant to be public. Use Firestore rules and App Check for security.

## 📞 Need Help?

- Firebase Documentation: https://firebase.google.com/docs
- Firebase Console: https://console.firebase.google.com/
- Stack Overflow: Tag your questions with `firebase`

---

**Your Firebase project is now ready! 🎉**
