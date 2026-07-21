import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    sendEmailVerification,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const btn = document.getElementById("signinBtn");

if(btn){

    btn.addEventListener("click", async () => {

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if(name === "" || email === "" || password === "" || confirmPassword === ""){

            showToast("❌ Please fill all fields.");

            return;

        }

        if(password !== confirmPassword){

            showToast("❌ Passwords do not match.");

            return;

        }

        try{

            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(userCredential.user,{
                displayName:name
            });

            await sendEmailVerification(userCredential.user);

            showToast("📧 Verification email sent!");

            setTimeout(()=>{

                window.location.href="signin.html";

            },2000);

        }

        catch(error){

            showToast(error.message);

        }

    });

}