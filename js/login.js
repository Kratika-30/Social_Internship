import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const btn = document.getElementById("signinBtn");

btn.addEventListener("click", async () => {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {

        showToast("❌ Please fill all fields.");

        return;

    }

    try {

        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        if (!userCredential.user.emailVerified) {

            showToast("📧 Please verify your email first.");

            await auth.signOut();

            return;

        }
        localStorage.setItem("loggedIn", "true");
localStorage.setItem("userName", userCredential.user.displayName);

        showToast("✅ Welcome to MakerHive!");

        setTimeout(() => {

            window.location.href = "index.html";

        }, 1500);

    }

    catch (error) {

        showToast(error.message);

    }

});