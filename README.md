# PredictaSense Dashboard

Dashboard web responsif untuk proyek IoT pemantauan suhu dan getaran mesin menggunakan ESP32, DS18B20, dan ADXL345. Tidak menggunakan OLED atau LED.

## Menjalankan di komputer
Buka `index.html` menggunakan browser. Koneksi internet diperlukan untuk memuat Chart.js dan font. Secara default dashboard memakai data simulasi.

## Publikasi gratis melalui GitHub Pages
1. Login ke https://github.com lalu buat repository baru, misalnya `predictasense`.
2. Upload `index.html`, `app.js`, dan `README.md` ke bagian utama (root) repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses selesai. GitHub akan memberikan alamat publik seperti `https://USERNAME.github.io/predictasense/`.

## Menghubungkan data ESP32 sungguhan
GitHub Pages hanya menyediakan hosting website statis. Untuk data sensor real-time, ESP32 harus mengirim data ke layanan backend/API yang tersedia di internet (HTTPS). Backend dapat berupa Firebase, Supabase, atau server milik sendiri.

Edit baris `const API_URL = "";` di `app.js` menjadi URL endpoint API. Endpoint harus mengembalikan JSON seperti:

```json
{"temperature":42.5,"vibration":0.32}
```

Pastikan backend mengizinkan CORS dari domain GitHub Pages. Untuk proyek nyata, gunakan autentikasi/API key dan jangan menaruh rahasia di file JavaScript publik.

## Ambang contoh
- Suhu: warning mulai 60 °C; bahaya mulai 70 °C.
- Getaran: warning mulai 0,8 g; bahaya mulai 1,2 g.

Nilai ini hanya contoh demo. Tentukan ambang sebenarnya dari spesifikasi mesin dan baseline pengukuran.
