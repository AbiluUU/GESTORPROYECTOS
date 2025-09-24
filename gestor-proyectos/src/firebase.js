import { initializeApp} from 'firebase/app';
import { getAuth} from 'firebase/auth';
import { getFirestore} from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAmW_53wZNZqkQbCp97VDEbbgFkCnZsXiw",
  authDomain: "gestionproyecto-c1d97.firebaseapp.com",
  projectId: "gestionproyecto-c1d97",
  storageBucket: "gestionproyecto-c1d97.firebasestorage.app",
  messagingSenderId: "1087080270640",
  appId: "1:1087080270640:web:69c3330d064386719656f5"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);