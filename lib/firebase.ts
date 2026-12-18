

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey:  "AIzaSyB5wCxMaArUI6sbN1u3Zqch-ogJKx487dw",
  authDomain: "authentic-8ffdf.firebaseapp.com",
  projectId: "authentic-8ffdf",
  storageBucket: "authentic-8ffdf.firebasestorage.app",
  messagingSenderId: "1077429788906",
  appId: "1:1077429788906:web:9bba1fddb515ff9116b793",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;
