import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


const firebaseConfig = {

    apiKey: "AIzaSyC0YEYNeGfGNo7JRGieXv43bRe7KKSqzM0",

    authDomain: "codegame-6d26d.firebaseapp.com",

    projectId: "codegame-6d26d",

    storageBucket: "codegame-6d26d.firebasestorage.app",

    messagingSenderId: "543174521387",

    appId: "1:543174521387:web:388385aab4c05fbba0706e"

};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Firestore
const db = getFirestore(app);


// Authentication
const auth = getAuth(app);


// Export
export {
    app,
    db,
    auth
};