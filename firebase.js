import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDN7_xFKhVnfRQp0hfn70iyg_JqNa5rdb0",
  authDomain: "final-project-9fb23.firebaseapp.com",
  projectId: "final-project-9fb23",
  storageBucket: "final-project-9fb23.appspot.com",
  messagingSenderId: "1024098661361",
  appId: "1:1024098661361:web:7cf6da862ce242b8e0ca50",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getDatabase(app);
