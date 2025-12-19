import { auth } from './firebase-config.js';
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// --- 1. CEK STATUS LOGIN ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("User:", user.email);
        
        // Tampilkan Email
        document.getElementById('userNameDisplay').innerText = user.email.split('@')[0]; // Ambil nama depan email saja
        
        // Tampilkan Role
        const role = localStorage.getItem('userRole');
        document.getElementById('userRoleDisplay').innerText = role === 'guru' ? "Guru Pengajar" : "Siswa RPL";

    } else {
        // Jika menyusup tanpa login
        window.location.href = "index.html";
    }
});

// --- 2. SIDEBAR TOGGLE ---
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');
const toggleBtn = document.getElementById('sidebarToggle');

if(toggleBtn){
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
    });
}

// --- 3. LOGOUT ---
const btnLogout = document.getElementById('btnLogout');
if(btnLogout){
    btnLogout.addEventListener('click', () => {
        if (confirm("Yakin ingin keluar?")) {
            signOut(auth).then(() => {
                localStorage.clear();
                window.location.href = "index.html";
            }).catch((error) => console.error(error));
        }
    });
}

// --- 4. ANIMASI TOMBOL ABSEN ---
const tombolAbsen = document.querySelectorAll('.btn-absen');
tombolAbsen.forEach(tombol => {
    tombol.addEventListener('click', function() {
        this.innerHTML = '<i class="fas fa-check"></i> Hadir';
        this.style.backgroundColor = "#00b894"; 
        this.disabled = true; 
        alert("Absensi berhasil tercatat di sistem!");
    });
});