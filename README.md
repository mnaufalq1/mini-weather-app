# 🌤️ Weather Information App

Aplikasi Informasi Cuaca interaktif berbasis web yang modern, ringan, dan kaya fitur. Aplikasi ini memungkinkan pengguna untuk memantau kondisi cuaca di berbagai belahan dunia secara instan menggunakan data real-time dari **OpenWeatherMap API** dan visualisasi peta interaktif dari **Leaflet.js**.

---

## ✨ Fitur Utama

Aplikasi ini dilengkapi dengan berbagai fitur interaktif untuk meningkatkan pengalaman pengguna (*user experience*):

*   🔍 **Pencarian Kota Dinamis:** Cari informasi cuaca di kota mana pun di dunia hanya dengan mengetik nama kota.
*   ⌨️ **Dukungan Tombol Enter:** Memudahkan pencarian tanpa perlu mengklik tombol, cukup tekan tombol `Enter` pada keyboard setelah mengetik.
*   📍 **Geolokasi Otomatis (GPS):** Mendeteksi lokasi terkini pengguna secara otomatis saat aplikasi pertama kali dibuka dan langsung menampilkan cuaca setempat.
*   🗺️ **Peta Interaktif Leaflet.js:** Dilengkapi dengan peta visual terintegrasi. Pengguna bisa langsung melihat titik lokasi di peta dengan animasi pergeseran (*flyTo*) yang halus.
*   🖱️ **Cari Cuaca via Klik Peta:** Cukup klik titik mana saja di peta untuk mendapatkan informasi cuaca di koordinat tersebut secara instan.
*   📊 **Informasi Cuaca Lengkap:** Menampilkan suhu, suhu terasa (*feels like*), status cuaca (beserta ikon), kelembaban udara, kecepatan angin, tekanan udara, jarak pandang (visibilitas dalam km), serta waktu matahari terbit (*sunrise*) & terbenam (*sunset*).
*   🌡️ **Konversi Satuan Suhu:** Fitur sakelar (*toggle*) instan untuk mengubah tampilan satuan suhu dari Celsius (°C) ke Fahrenheit (°F) tanpa *reload* halaman.
*   🌙 **Mode Gelap / Terang (Dark/Light Mode):** Menjaga kenyamanan mata pengguna dengan tema latar belakang yang dapat diubah sesuai keinginan.

---

## 🛠️ Teknologi yang Digunakan

Aplikasi ini dibangun murni menggunakan teknologi *frontend* tanpa *framework* berat (Vanilla Web Development):

*   **HTML5** – Untuk menyusun struktur elemen halaman web.
*   **CSS3** – Untuk dekorasi tata letak, animasi halus, dan manajemen tema warna (Gelap/Terang).
*   **Vanilla JavaScript** – Untuk logika aplikasi, manipulasi DOM, pemrosesan data, dan integrasi API.
*   **OpenWeatherMap API** – Sumber data cuaca global yang akurat dan *real-time*.
*   **Leaflet.js** – *Library* peta open-source yang ringan untuk menampilkan peta interaktif.

---

## 📂 Struktur Folder Proyek

```text
weather-information/
│
├── index.html          # File utama struktur website
├── style/
│   └── style.css       # File pengatur tampilan dan mode gelap/terang
└── js/
    └── script.js       # File logika JavaScript, integrasi API, dan Peta
