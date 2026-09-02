import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBLZfAya2Qe8m86vzl63vq3MwQvQ1X1Npw",
  authDomain: "hacklingo-d21df.firebaseapp.com",
  projectId: "hacklingo-d21df",
  storageBucket: "hacklingo-d21df.firebasestorage.app",
  messagingSenderId: "691140014570",
  appId: "1:691140014570:web:8be43e2617711bdbfac293"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;