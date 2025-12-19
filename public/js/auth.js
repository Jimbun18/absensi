import { auth, db } from './firebase-config.js';
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const loginForm = document.getElementById('loginForm');

// --- 1. CAPTCHA RANDOM ---
let jawabanBenar = 0;
function generateCaptcha() {
    const angka1 = Math.floor(Math.random() * 10) + 1;
    const angka2 = Math.floor(Math.random() * 10) + 1;
    jawabanBenar = angka1 + angka2;
    document.getElementById('math-question').innerText = `${angka1} + ${angka2}?`;
    document.getElementById('captcha-input').value = "";
}
generateCaptcha();

// --- 2. LOGIKA LOGIN BERSIH ---
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const captchaInput = document.getElementById('captcha-input').value;
    const selectedRole = document.querySelector('input[name="role"]:checked').value;
    const btnLogin = document.getElementById('btnLogin');

    // Validasi Captcha
    if (parseInt(captchaInput) !== jawabanBenar) {
        alert("Captcha salah! Silakan hitung ulang.");
        generateCaptcha();
        return;
    }

    // Efek Loading
    btnLogin.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
    btnLogin.disabled = true;

    try {
        // A. Login ke Firebase Auth
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // B. Ambil Data Jabatan dari Firestore
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const userData = docSnap.data();
            const roleAsli = userData.role;

            // C. Cek Kesesuaian Role
            if (roleAsli !== selectedRole) {
                throw new Error("ROLE_MISMATCH"); // Error buatan kita sendiri
            }

            // D. Login Sukses & Simpan Sesi
            localStorage.setItem('userRole', roleAsli);
            localStorage.setItem('userEmail', user.email);
            localStorage.setItem('userName', userData.nama || user.email);

            alert(`Login Berhasil! Selamat datang, ${userData.nama || 'User'}.`);
            
            // E. PENGALIHAN HALAMAN (REDIRECT)
            if (roleAsli === 'guru') {
                // Guru diarahkan ke dashboard khusus (nanti kita buat)
                window.location.href = "dashboard-guru.html"; 
            } else {
                // Siswa diarahkan ke dashboard biasa
                window.location.href = "dashboard.html";
            }

        } else {
            throw new Error("DATA_NOT_FOUND");
        }

    } catch (error) {
        console.error(error); // Tetap log error sistem untuk jaga-jaga
        
        // Logout paksa jika gagal validasi role
        await auth.signOut();
        localStorage.clear();

        let pesan = "Terjadi kesalahan saat login.";

        if (error.message === "ROLE_MISMATCH") {
            pesan = `AKSES DITOLAK!\nAkun ini terdaftar sebagai ${selectedRole === 'siswa' ? 'GURU' : 'SISWA'}.`;
        } else if (error.message === "DATA_NOT_FOUND") {
            pesan = "Data pengguna tidak ditemukan di database.";
        } else if (error.code === 'auth/invalid-credential') {
            pesan = "Email atau Password salah.";
        }

        alert(pesan);
        generateCaptcha();
        
    } finally {
        btnLogin.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In';
        btnLogin.disabled = false;
    }
});