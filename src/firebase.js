import { initializeApp } from "firebase/app";
import { getAuth, FacebookAuthProvider, signInWithPopup } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Current Firebase Project (For Auth & Hosting)
const firebaseConfig = {
  apiKey: "AIzaSyAsFqXmlKbJmh6PASFy1IqHxfNWN3RIu7w",
  authDomain: "reactappfrontend-123.firebaseapp.com",
  projectId: "reactappfrontend-123",
  storageBucket: "reactappfrontend-123.appspot.com", // Default storage (not used)
  messagingSenderId: "885121202858",
  appId: "1:885121202858:web:642dc22929cff1f98aeed3"
};

// Previous Firebase Project (For Storage)
const storageConfig = {
  storageBucket: "smartlockapp-35d31.appspot.com", // Use previous project's storage
};

// Initialize Firebase Apps
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const storage = getStorage(app, storageConfig.storageBucket); // Use previous project's storage

const facebookProvider = new FacebookAuthProvider();
facebookProvider.setCustomParameters({ display: "popup" });

// Cloudinary Configuration
const CLOUDINARY_UPLOAD_URL = "https://api.cloudinary.com/v1_1/dee28wtos/image/upload";
const CLOUDINARY_UPLOAD_PRESET = "upload"; // If using an unsigned preset

// Export everything once
export { 
  auth, 
  facebookProvider, 
  signInWithPopup, 
  storage, 
  CLOUDINARY_UPLOAD_URL, 
  CLOUDINARY_UPLOAD_PRESET 
};

export default app;
