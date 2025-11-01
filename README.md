# 🏠 HomeCo - Professional Home Services Booking Website

A fully responsive and modern home services booking platform built with React, Tailwind CSS, Framer Motion, and Firebase.

![HomeCo Preview](https://via.placeholder.com/1200x600/3b82f6/ffffff?text=HomeCo+-+Your+Trusted+Home+Service+Partner)

## ✨ Features

- 🎨 **Modern UI/UX**: Beautiful gradient designs with smooth Framer Motion animations
- 🔐 **Firebase Authentication**: Secure login with email/password and Google OAuth
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- 🔍 **Smart Search**: Filter services by name, category, and location
- 📅 **Easy Booking**: Simple 3-step booking process with date/time selection
- 👤 **User Dashboard**: Track and manage all your service bookings
- 🎯 **Service Categories**: Carpentry, Plumbing, Electrical, Tutoring, and more
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development and builds
- 🎭 **Smooth Animations**: Enhanced user experience with Framer Motion

## 🚀 Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Icons**: Lucide React
- **Date Picker**: React Datepicker
- **Notifications**: React Toastify
- **Build Tool**: Vite

## 🌐 Deployment to Render

1. Create a new **Static Site** in Render
2. Connect your GitHub repository
3. Configure the build settings:
   - Build Command: `npm install --legacy-peer-deps && npm run build`
   - Publish Directory: `dist`

4. Set up environment variables in Render dashboard:
   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

5. Deploy! Your site will be available at `https://your-app-name.onrender.com`

> **Important**: Add your Render deployment URL to Firebase Auth authorized domains in the Firebase Console.

```

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd homeco
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password and Google)
   - Enable Firestore Database
   - Copy your Firebase config and update `src/firebase/config.ts`:
   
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

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
homeco/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ProtectedRoute.tsx
│   ├── pages/             # Page components
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── SignupPage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── DashboardPage.tsx
│   │   └── BookingPage.tsx
│   ├── context/           # React Context
│   │   └── AuthContext.tsx
│   ├── firebase/          # Firebase configuration
│   │   └── config.ts
│   ├── data/              # Mock data
│   │   └── services.ts
│   ├── types/             # TypeScript types
│   │   └── index.ts
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🎯 Key Features Explained

### Authentication
- Secure user registration and login
- Google OAuth integration
- Protected routes for authenticated users
- Persistent session management

### Service Booking
- Browse available services with rich information
- Filter by category and search by keywords
- View detailed service information
- Select date and time slots
- Provide problem description and location
- Instant booking confirmation

### User Dashboard
- View all your bookings
- Track booking status (Pending, Confirmed, Completed)
- Quick statistics overview
- Easy navigation to book new services

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interface
- Optimized for performance

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Colors
Update colors in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    50: '#eff6ff',
    // ... add your custom colors
  }
}
```

### Services
Add or modify services in `src/data/services.ts`

### Animations
Customize animations in components using Framer Motion variants

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the 'dist' folder
```

## 📝 Environment Variables

Create a `.env` file for environment-specific configuration:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👥 Contact

For any questions or support, please reach out to support@homeco.com

---

**Built with ❤️ using React, Tailwind CSS, and Firebase**
