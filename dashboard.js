import { getAuth, onAuthStateChanged, deleteUser, signOut } from "./firebaseConfig.js";
const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
    // ...
    console.log('user logged in');
    console.log(user);
  } else {
    console.log('user not logged in');
    window.location.replace("index.html")
  }
});
let logoutCurrentUser = async () => {
  try {
    await signOut(auth).then(() => {
      console.log("successfully sign out")
    })
  } catch (error) {
    console.error(error)
  }
}
let deleteCurrentUser = async() => {
try {
     const user = auth.currentUser;
    await deleteUser(user).then(() => {
      console.log("user account deleted!");
    })
} catch (error) {
    console.error(error)
}
}
document.querySelector("#delete-btn").addEventListener('click', () => (deleteCurrentUser()))
document.querySelector("#logout-btn").addEventListener('click', () => (logoutCurrentUser()))