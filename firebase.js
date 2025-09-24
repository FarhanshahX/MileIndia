// firebase.js - Firebase Configuration
import { initializeApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your Firebase config - Replace with your actual config
const firebaseConfig = {
  apiKey: "AIzaSyBgHfAviMtTyaB716WshSGHlrtDDfmDufE",
  authDomain: "track-haul.firebaseapp.com",
  projectId: "track-haul",
  storageBucket: "track-haul.firebasestorage.app",
  messagingSenderId: "548848588445",
  appId: "1:548848588445:web:3aa326c9adcbe77f8a6674",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialize Firestore
const db = getFirestore(app);

export { auth, db };
export default app;
