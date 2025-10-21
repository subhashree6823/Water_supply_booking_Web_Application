import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBRekkYVdF1WnruIG79dV2WunS3jTgX7Us",
  authDomain: "pampanadhi-water-supply.firebaseapp.com",
  projectId: "pampanadhi-water-supply",
  storageBucket: "pampanadhi-water-supply.firebasestorage.app",
  messagingSenderId: "862072408133",
  appId: "1:862072408133:web:08ad44cc13f16ec05c3b2c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
