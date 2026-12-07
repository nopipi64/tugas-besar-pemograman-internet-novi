# RANCANGAN TUGAS BESAR PROJECT UAS - KEDAI AYAM GEPREK

**Nama**: Novi Nur Azizah  
**NIM**: 2507647  
**Kelas**: 3-A  
**Prodi**: Pendidikan Ilmu Komputer  

---

## 1. Konsep dan Gambaran Umum Website
- **a. Nama Proyek**: Kedai Ayam Geprek
- **b. Konsep**: Website ini akan berfungsi sebagai profil usaha sekaligus katalog menu digital interaktif. Desainnya difokuskan pada visual makanan yang tajam dan navigasi yang sangat sederhana agar pelanggan bisa langsung memesan.
- **c. Gambaran Alur**:  
  Pengguna masuk ke halaman utama (Hero) &rarr; Melihat highlight promo &rarr; Menjelajahi katalog menu dengan opsi tingkat kepedasan &rarr; Memilih pesanan &rarr; Diarahkan langsung ke WhatsApp UMKM untuk proses checkout dan pembayaran.

---

## 2. Tujuan dan Target Pengguna
### Tujuan Website:
1. Mendigitalisasi UMKM Ayam Geprek agar memiliki presensi online yang profesional.
2. Mempermudah pelanggan melihat variasi menu, harga, dan level pedas secara *real-time*.
3. Meningkatkan konversi penjualan melalui fitur pemesanan langsung.

### Target Pengguna:
1. Mahasiswa dan pelajar di sekitar area kampus/sekolah yang mencari makanan terjangkau dan cepat.
2. Pekerja kantoran yang membutuhkan makan siang praktis.
3. Masyarakat umum pecinta kuliner pedas.

---

## 3. Typography
Pilihan font merepresentasikan kesan modern, bersih, namun tetap dinamis dan cocok untuk industri F&B.
- **a. Heading/Judul (Display)**: `Poppins` atau `Montserrat` (*Bold / Extra Bold*). Memberikan kesan tegas, modern, dan sangat menonjol untuk menarik perhatian pada nama menu atau promo.
- **b. Body Text/Paragraf**: `Open Sans` atau `Inter` (*Regular / Medium*). Font sans-serif yang sangat bersih dan mudah dibaca pada layar kecil (*mobile*), ideal untuk deskripsi menu dan harga.

---

## 4. Color Palette
Menggunakan prinsip psikologi warna makanan; merah dan kuning/oranye terbukti secara ilmiah dapat merangsang nafsu makan.
- **a. Primary Color (Merah Sambal - `#E63946`)**: Digunakan untuk tombol utama (seperti "Pesan Sekarang"), aksen, dan ikon. Merepresentasikan rasa pedas dan energi.
- **b. Secondary Color (Kuning Keemasan/Tepung Crispy - `#FFB703`)**: Digunakan untuk elemen pendukung, badge promo, atau bintang rating. Memberikan kesan hangat dan gurih.
- **c. Background Color (Putih Tulang/Cream - `#FAFAFA`)**: Warna latar belakang utama agar mata tidak cepat lelah dan foto produk ayam geprek bisa terlihat lebih kontras.
- **d. Text Color (Abu-abu Gelap - `#2B2B2B`)**: Digunakan untuk teks agar lebih lembut di mata dibandingkan warna hitam pekat (`#000000`).

---

## 5. Elemen Desain dan Fitur Utama
- **a. Hero Section**: Gambar banner berkualitas tinggi dari ayam geprek yang sedang diulek dengan sambal, dilengkapi headline penawaran menarik dan tombol CTA utama.
- **b. Katalog Menu Interaktif (JS)**: Grid responsif yang menampilkan menu (*Geprek Original*, *Geprek Keju*, *Geprek Mozzarella*). Dilengkapi fitur filter menggunakan JavaScript (misal: filter berdasarkan *"Promo"*, *"Paket Nasi"*, atau *"Ala Carte"*).
- **c. Customization Level Pedas**: Fitur pemilihan level pedas (Level 1–5) menggunakan slider atau radio button yang nilainya ditangkap oleh sistem.
- **d. WhatsApp Checkout**: Algoritma JavaScript yang mengumpulkan pesanan dari array keranjang, lalu memformatnya menjadi teks URL encode untuk dikirimkan ke link `wa.me/nomorUMKM`.
- **e. Lokasi & Ulasan**: Embed Google Maps untuk rute ke lokasi kedai, serta carousel (slider) testimoni pelanggan.

---

## 6. Rencana Timeline Pengerjaan

| Tahapan | Fokus Pekerjaan | Target Luaran |
| :--- | :--- | :--- |
| **Minggu 1: Riset & Desain** | Menganalisis kebutuhan menu UMKM, merancang UI/UX, dan menyiapkan aset gambar. | Rancangan UI selesai, color palette & typography terkunci. |
| **Minggu 2: Slicing HTML & CSS** | Membangun struktur HTML dasar, styling dengan CSS (Bootstrap/Tailwind). Memastikan layout responsif di mobile dan desktop. | Halaman web statis (Hero, Menu, Footer) sudah dapat diakses dan responsif. |
| **Minggu 3: Logika JavaScript** | Mengubah layout statis menjadi dinamis. Menulis fungsi untuk merender menu dari Array, membuat fitur tambah/kurang keranjang, perhitungan total otomatis, dan mengaktifkan integrasi tombol WhatsApp. | Web menjadi interaktif, fitur keranjang belanja dan checkout berfungsi dengan baik. |
| **Minggu 4: Testing & Evaluasi** | Melakukan debugging, menguji performa di berbagai browser, memperbaiki error. | Website dirilis, siap dipresentasikan. |
