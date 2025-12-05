import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/setup#config-object
const firebaseConfig = {
  apiKey: "AIzaSyDEFAPJzp5lJKwljffbx_gpDSj_VhNfuro",
  authDomain: "educom-6b07b.firebaseapp.com",
  projectId: "educom-6b07b",
  storageBucket: "educom-6b07b.appspot.com",
  messagingSenderId: "203167579914",
  appId: "1:203167579914:web:9387142fc2ea24f39a84f3",
  measurementId: "G-DBFD6HZPWY"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
