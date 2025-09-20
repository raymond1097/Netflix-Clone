import { initializeApp } from "firebase/app"; //starts Firebase with your project config

import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth"; //This handle authentication
import { addDoc, collection, getFirestore } from "firebase/firestore"; //used for database (Firestore)
import { toast } from "react-toastify"; //shows error messages as popup notifications
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
//These keys connect your React app to your Firebase project.
//apiKey is safe for client use (not secret).
//projectId, storageBucket, appId identify your Firebase app
const firebaseConfig = {
  apiKey: "AIzaSyBkUlwuVyJqMb98-xkcAbYGtVR6CyKe4q0",
  authDomain: "netflix-clone-3a19d.firebaseapp.com",
  projectId: "netflix-clone-3a19d",
  storageBucket: "netflix-clone-3a19d.firebasestorage.app",
  messagingSenderId: "1061526983962",
  appId: "1:1061526983962:web:ec579a2b8d2af4b95848a3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig); //This starts firebase with your project config

// Initialize firebase authentication
const auth = getAuth(app) //This enables firebase authentication

// Configuring firestore
const db = getFirestore(app) //This enables firebase database

// User signUp function
const signUp = async(name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password)

    // Finding the user detail
    const user = res.user

    //Storing the user details in the firestore database
    await addDoc(collection(db, "user"), {
      //Defining the data that will sore in this user collection
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    })
  } catch (error) {
    console.log(error)
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
}

const login = async(email, password) => {
  try {
     await signInWithEmailAndPassword(auth, email, password)
  } catch (error) {
    console.log(error)
    toast.error(error.code.split('/')[1].split('-').join(" "))
  }
}

const logout = () => {
  signOut(auth)
}

export {auth, db, login, signUp, logout}

//In short:
//This file connects your React app to Firebase. It handles user signup, login, and logout, while also saving user data in Firestore