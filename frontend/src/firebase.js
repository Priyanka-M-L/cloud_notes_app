import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD3GepWfiiHWSV4KdrIY6HZnS6PGbDAqhM",
  authDomain: "cloud-app-25fce.firebaseapp.com",
  projectId: "cloud-app-25fce",
  storageBucket: "cloud-app-25fce.firebasestorage.app",
  messagingSenderId: "733459057231",
  appId: "1:733459057231:web:a8d8b148426ffd968cf83a",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});