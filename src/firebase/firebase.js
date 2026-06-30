import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCxBf7zLDZRjM0IDDghAlQGt0XUibi_--I",
  authDomain: "bookinghub-ac4d7.firebaseapp.com",
  projectId: "bookinghub-ac4d7",
  storageBucket: "bookinghub-ac4d7.firebasestorage.app",
  messagingSenderId: "617372848296",
  appId: "1:617372848296:web:98d248b1de7c8bdcb0b29d",
  measurementId: "G-SYDJDEVFYW"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

// Social Login Providers
// export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
export { signInWithEmailAndPassword, createUserWithEmailAndPassword };