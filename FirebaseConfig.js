import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCQRcwlnqljM1iBK13QsdMjSP5HCn7rPdY",
  authDomain: "pet-app-adb57.firebaseapp.com",
  projectId: "pet-app-adb57",
  storageBucket: "pet-app-adb57.appspot.com",
  messagingSenderId: "879470417043",
  appId: "1:879470417043:web:88efee1d35b0e0b2f9e966"
};

const app = initializeApp(firebaseConfig);

// 🔥 THIS IS WHAT YOU WERE MISSING
export const db = getFirestore(app);
