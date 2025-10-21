



import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCLl12MFwQoAgIT-8zJiMvWDH0jkXYGFDM",
  authDomain: "netflix-clone-a1f78.firebaseapp.com",
  projectId: "netflix-clone-a1f78",
  storageBucket: "netflix-clone-a1f78.firebasestorage.app",
  messagingSenderId: "368638605771",
  appId: "1:368638605771:web:f71b3c0ba3125f96c45e4e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// initializing firebase authentication
const auth = getAuth(app);
const db = getFirestore(app);
const signUp = async (name, email, password) => {
    try{
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        })
    }
    catch(error){
        console.log(error);
        alert(error.code.split('/')[1].split('-').join(' '));
    }
}

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(' '));  
    }
}

const logout = () => {
    signOut(auth);
}

export {auth, db, login, signUp, logout}