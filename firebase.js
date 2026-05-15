// Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";


// Your Firebase config
const firebaseConfig = {

    apiKey: "AIzaSyDgXFX1DsOmqNXS6Vub3lKcAd6CDAKSjJY",

    authDomain: "bpdl-shop.firebaseapp.com",

    projectId: "bpdl-shop",

    storageBucket: "bpdl-shop.firebasestorage.app",

    messagingSenderId: "991649330752",

    appId: "1:991649330752:web:09403c7c77ff27a73e11a5",

    measurementId: "G-VWP449W9F2"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


// LOGIN FUNCTION
window.loginUser = async function () {

    let email =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    try {

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Login Successful 🎉");

        window.location.href = "index.html";

    } catch (error) {

        alert(error.message);
    }
};


// SIGNUP FUNCTION
window.signupUser = async function () {

    let email =
        document.getElementById("username").value;

    let password =
        document.getElementById("password").value;

    try {

        await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Account Created 🎉");

    } catch (error) {

        alert(error.message);
    }
};


// LOGOUT FUNCTION
window.logoutUser = async function () {

    await signOut(auth);

    alert("Logged Out");

    window.location.href = "login.html";
};