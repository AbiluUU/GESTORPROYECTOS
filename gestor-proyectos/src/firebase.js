import{initializeApp} from 'firebase/app';
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyDpPUIFARE3Xb0tvek5tYkg4i8QuDfmZf8",
  authDomain: "gestorproyectos-ea193.firebaseapp.com",
  projectId: "gestorproyectos-ea193",
  storageBucket: "gestorproyectos-ea193.firebasestorage.app",
  messagingSenderId: "428709832347",
  appId: "1:428709832347:web:aea9907e05dea2ef66c83e",
  measurementId: "G-5S3G30EWVS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics =getAnalytics(app)
export const auth =getAuth(app);
export const db = getFirestore(app);

