import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// Make sure to create a .env file with your actual Firebase credentials
// See .env.example for reference
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Validate Firebase configuration
const validateFirebaseConfig = () => {
  const requiredFields = [
    'apiKey',
    'authDomain',
    'projectId',
    'storageBucket',
    'messagingSenderId',
    'appId'
  ];
  
  const missingFields = requiredFields.filter(
    field => !firebaseConfig[field as keyof typeof firebaseConfig] || 
    firebaseConfig[field as keyof typeof firebaseConfig] === `your_${field.toLowerCase()}_here` ||
    firebaseConfig[field as keyof typeof firebaseConfig]?.toString().includes('your_')
  );

  if (missingFields.length > 0) {
    console.error(
      '❌ Firebase Configuration Error!\n\n' +
      '🔥 Missing or invalid Firebase credentials.\n' +
      '📝 Please follow these steps:\n\n' +
      '1. Go to https://console.firebase.google.com/\n' +
      '2. Create a new project or select an existing one\n' +
      '3. Go to Project Settings > General\n' +
      '4. Scroll to "Your apps" and click the web icon (</>)\n' +
      '5. Copy your Firebase configuration\n' +
      '6. Create a .env file in the project root\n' +
      '7. Add your Firebase credentials (see .env.example)\n\n' +
      '📖 See FIREBASE_SETUP.md for detailed instructions\n\n' +
      `Missing/Invalid fields: ${missingFields.join(', ')}`
    );
    
    // Show user-friendly error in the browser
    const errorMessage = document.createElement('div');
    errorMessage.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      font-family: system-ui, -apple-system, sans-serif;
      z-index: 9999;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    `;
    errorMessage.innerHTML = `
      <div style="max-width: 800px; margin: 0 auto;">
        <h2 style="margin: 0 0 10px 0; font-size: 20px; display: flex; align-items: center; gap: 10px;">
          🔥 Firebase Configuration Required
        </h2>
        <p style="margin: 0 0 15px 0; opacity: 0.95; font-size: 14px;">
          Your Firebase credentials are missing or invalid. Please set up Firebase to use authentication features.
        </p>
        <details style="margin-top: 10px;">
          <summary style="cursor: pointer; font-weight: 600; margin-bottom: 10px;">
            📖 Quick Setup Instructions (Click to expand)
          </summary>
          <ol style="margin: 10px 0; padding-left: 20px; font-size: 13px; line-height: 1.6;">
            <li>Go to <a href="https://console.firebase.google.com/" target="_blank" style="color: #fff; text-decoration: underline;">Firebase Console</a></li>
            <li>Create a new project or select existing</li>
            <li>Enable Email/Password Authentication</li>
            <li>Get your web app configuration</li>
            <li>Create a <code style="background: rgba(0,0,0,0.2); padding: 2px 6px; border-radius: 3px;">.env</code> file with your credentials</li>
            <li>Restart the development server</li>
          </ol>
          <p style="margin: 10px 0 0 0; font-size: 12px; opacity: 0.9;">
            See <strong>FIREBASE_SETUP.md</strong> for detailed instructions.
          </p>
        </details>
      </div>
    `;
    
    // Add to page when DOM is ready
    if (document.body) {
      document.body.insertBefore(errorMessage, document.body.firstChild);
    } else {
      window.addEventListener('DOMContentLoaded', () => {
        document.body.insertBefore(errorMessage, document.body.firstChild);
      });
    }
  }
  
  return missingFields.length === 0;
};

// Validate configuration
const isConfigValid = validateFirebaseConfig();

// Initialize Firebase
const app = isConfigValid ? initializeApp(firebaseConfig) : null as any;

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
