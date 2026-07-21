// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyB4C2DhWS1qPLcCdDCnqYerYvGDu26RjWA",
  authDomain: "makerhive-d8513.firebaseapp.com",
  projectId: "makerhive-d8513",
  storageBucket: "makerhive-d8513.firebasestorage.app",
  messagingSenderId: "559623918504",
  appId: "1:559623918504:web:fe9080ad5abbd90f93c39d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

export { auth };