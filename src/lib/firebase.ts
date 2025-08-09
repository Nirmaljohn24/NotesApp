
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC4_BjtcxwiLnNKvC4cAtSkbd_NhT0AfbM",
  authDomain: "notenest-3770b.firebaseapp.com",
  projectId: "notenest-3770b",
  storageBucket: "notenest-3770b.firebasestorage.app",
  messagingSenderId: "858493466655",
  appId: "1:858493466655:web:82056a8ca7a4395b3cfd2a",
  measurementId: "G-L3FR9KNY8V"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};
