import { initializeApp} from 'firebase/app';
import { getAuth} from 'firebase/auth';
import { getFirestore} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBCgeVIkwx7VyQixc4HNqO1ZzdSpil-eNM",
  authDomain: "gestion-de-proyecto-a4f72.firebaseapp.com",
  projectId: "gestion-de-proyecto-a4f72",
  storageBucket: "gestion-de-proyecto-a4f72.firebasestorage.app",
  messagingSenderId: "442407133239",
  appId: "1:442407133239:web:7beaa353bec2ceb7f59fb2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);