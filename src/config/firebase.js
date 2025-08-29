
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';


const firebaseConfig = {
 apiKey: "AIzaSyDLVdm9fUOGMncGaPjOp2sSj_hHG8PF5mw",
  authDomain: "incident-app-3c873.firebaseapp.com",
  projectId: "incident-app-3c873",
  storageBucket: "incident-app-3c873.firebasestorage.app",
  messagingSenderId: "747008308193",
  appId: "1:747008308193:web:da335e463360a007ca98a0",
  measurementId: "G-8RXH0T3HF9"
};


const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
export const storage = getStorage(app);
