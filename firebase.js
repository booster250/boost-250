
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAEoHT8OyOYt0ANf2BZyV1ujmA7xG3PoN8",
  authDomain: "boost-250.firebaseapp.com",
  projectId: "boost-250",
  storageBucket: "boost-250.firebasestorage.app",
  messagingSenderId: "637651901721",
  appId: "1:637651901721:web:612a39e0a1cb7b1242f988",
  measurementId: "G-0TQYRZ1V8F"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;
