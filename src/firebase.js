import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB1ywlTTfXV011jLfr8pEI3YwYVnWpTfh8",
  authDomain: "food-order-app-77342.firebaseapp.com",
  projectId: "food-order-app-77342",
  storageBucket: "food-order-app-77342.firebasestorage.app",
  messagingSenderId: "581043320358",
  appId: "1:581043320358:web:5a39db8e0465b787a598e7",
  measurementId: "G-Q527G5WNCY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;