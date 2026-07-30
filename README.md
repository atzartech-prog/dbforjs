# JSDB Explorer 🚀

Aplikasi interaktif berbasis **HTML, CSS, dan Vanilla JavaScript** untuk mempelajari seluk-beluk berbagai jenis database yang dapat dipadukan dengan pemrograman JavaScript (baik client-side browser maupun server-side Node.js).

---

## 🗄️ Database yang Dipelajari

Aplikasi ini mencakup pembelajaran mendalam dan simulator interaktif untuk 7 database terpopuler:

1. **LocalStorage / SessionStorage**: Web storage bawaan browser (Key-Value) untuk data persisten berkapasitas kecil (~5MB).
2. **IndexedDB**: Database objek transaksional di sisi browser untuk penanganan data terstruktur skala besar secara asinkron.
3. **SQLite**: Database relasional SQL ringkas berbasis file tunggal yang sangat ideal untuk pengujian dan aplikasi desktop.
4. **MongoDB**: Database NoSQL berorientasi dokumen JSON (BSON) yang fleksibel tanpa skema (MERN Stack).
5. **PostgreSQL**: Database relasional SQL canggih skala enterprise dengan dukungan data semi-terstruktur native JSONB.
6. **Redis**: Penyimpanan RAM (In-Memory) super cepat dengan dukungan masa aktif data (TTL/Time-to-Live) untuk caching dan session.
7. **Firebase Cloud Firestore**: Cloud NoSQL Document DB serverless dengan sinkronisasi data real-time bawaan.

---

## ✨ Fitur Utama

*   **Simulator Interaktif**:
    *   **LocalStorage**: Coba jalankan `setItem()`, `getItem()`, `removeItem()` secara visual.
    *   **IndexedDB**: Kelola data user pada Object Store `users` dengan log konsol asinkron.
    *   **SQLite**: Jalankan query SQL (`SELECT`, `INSERT`, `DELETE`) dan lihat skema tabel.
    *   **MongoDB**: Tambah dan cari dokumen JSON dengan filter query BSON kustom.
    *   **Redis**: Simulasikan penyimpanan RAM lengkap dengan bar visual durasi TTL.
    *   **SQL Joins**: Visualisasikan hubungan relasi data (`INNER`, `LEFT`, `RIGHT JOIN`) dengan animasi interaktif.
*   **Katalog Database**: Matriks perbandingan komprehensif berisi kelebihan (pros), kekurangan (cons), library JS pendukung, dan kasus penggunaan terbaik.
*   **Kuis Evaluasi**: 5 pertanyaan pilihan ganda acak untuk menguji pemahaman Anda, dilengkapi analisis skor dan ulasan penjelasan jawaban.
*   **Toggle Tema**: Mode gelap (default) dan mode terang untuk kenyamanan visual.

---

## 🚀 Cara Menjalankan Secara Lokal

Aplikasi ini menggunakan server Node.js statis sederhana tanpa dependensi eksternal.

1.  **Masuk ke Direktori Project**:
    ```bash
    cd belajar-database-js
    ```
2.  **Jalankan Server**:
    ```bash
    node server.js
    ```
3.  **Buka di Browser**:
    Akses server melalui URL: [http://localhost:8080](http://localhost:8080)

---

## 📂 Struktur File

*   `index.html` - Struktur utama antarmuka pengguna (Dashboard, Simulator, Quiz, Katalog).
*   `style.css` - Desain UI modern premium (glassmorphism, animer, responsive layout).
*   `app.js` - Logika inti dari simulator interaktif, query SQL, manipulasi MongoDB BSON, dan mesin kuis.
*   `server.js` - Server statis Node.js internal.
*   `.gitignore` - Konfigurasi pengecualian file pelacak git.

---

*Project ini dibuat untuk membantu developer JavaScript menguasai integrasi penyimpanan data.*
