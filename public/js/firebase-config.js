// Import fungsi yang dibutuhkan dari SDK Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// KONFIGURASI FIREBASE ANDA
// PENTING: Ganti nilai di bawah ini dengan kode yang Anda dapat dari Firebase Console tadi
const firebaseConfig = {
  apiKey: "AIzaSyA3IrtnzHZi4WUjMTdQpFk68PLz_YsKppA",
  authDomain: "smkpoltek-2025.firebaseapp.com",
  projectId: "smkpoltek-2025",
  storageBucket: "smkpoltek-2025.firebasestorage.app",
  messagingSenderId: "196729386602",
  appId: "1:196729386602:web:4f6a57cfcc9f2806543c13"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export agar bisa dipakai di file lain
export { auth, db };