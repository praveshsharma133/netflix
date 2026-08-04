import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGv9YddPU6ItVSScRmrb4P_GUvfUwd6JQ",
  authDomain: "netflix-clone-cfa3e.firebaseapp.com",
  projectId: "netflix-clone-cfa3e",
  storageBucket: "netflix-clone-cfa3e.firebasestorage.app",
  messagingSenderId: "48761404543",
  appId: "1:48761404543:web:bdacacd9be2071b7f5d34a",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      authProvider: "local",
      email,
    });
  } catch (error) {
    console.log(error);
    alert(error);
  }
};

const login = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);
    return res;
  } catch (error) {
    console.log(false);
    alert(error);
    return false;
  }
};

const logout = () => {
  signOut(auth);
};

export { auth, db, signup, login, logout };
