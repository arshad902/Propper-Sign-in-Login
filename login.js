import { getAuth, signInWithEmailAndPassword, onAuthStateChanged } from "./firebaseConfig.js";

const auth = getAuth();

onAuthStateChanged(auth, (user) => {
    if (user) {
        const uid = user.uid;

        console.log('user logged in');
        console.log(user);

        window.location.replace("dashboard.html")
    } else {
        console.log('user not logged in');
    }
});
let validation = () => {
    let email = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;
    if (email === "") {
        alert("Please enter your email");
        return false;
    }
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email");
        return false;
    }
    if (password === "") {
        alert("Please enter your password");
        return false;
    }
    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }
    return true;
}
let exixtingUser = async() => {
    if (!validation()) {
        return;
    }
    let email = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;

    try {
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );
        const user = userCredential.user;
        console.log("user successfully login", user);
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}
document.querySelector("#login-btn").addEventListener("click", () => exixtingUser());