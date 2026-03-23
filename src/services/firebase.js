// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // nếu dùng Firestore
import { getAuth } from "firebase/auth"; // nếu dùng Authentication

const firebaseConfig = {
  apiKey: "AIzaSyD30QgRwelVVj4mzHV0ICpLh86u1a9HGsQ",
  authDomain: "quanly-tour.firebaseapp.com",
  projectId: "quanly-tour",
  storageBucket: "quanly-tour.appspot.com", // sửa lại .appspot.com
  messagingSenderId: "1346211253",
  appId: "1:1346211253:web:2cd97c4f89a75a909e5dfc",
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Export các dịch vụ bạn muốn dùng
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;