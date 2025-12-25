import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// Configuration for project 'veggiego-23269'
const firebaseConfig = {
  apiKey: "AIzaSyAFIyebazEcxgUoerzoAL4G-miSnMkRwVM",
  authDomain: "veggiego-23269.firebaseapp.com",
  databaseURL: "https://veggiego-23269-default-rtdb.firebaseio.com",
  projectId: "veggiego-23269",
  storageBucket: "veggiego-23269.firebasestorage.app",
  messagingSenderId: "978626846670",
  appId: "1:978626846670:web:035f3e88a058b8ba77959f",
  measurementId: "G-JW396H8DZP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and get a reference to the service
export const db = getDatabase(app);
export const auth = getAuth(app);