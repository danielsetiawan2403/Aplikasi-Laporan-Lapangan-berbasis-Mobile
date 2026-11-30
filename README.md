# Aplikasi Laporan Kondisi Lapangan

Aplikasi mobile sederhana untuk mencatat laporan kondisi lapangan secara offline. Dibuat dengan **React Native (Expo)**, **TypeScript**, dan **SQLite** (`expo-sqlite`).

## Tampilan Aplikasi

<table>
  <tr>
    <th align="center">Form kosong</th>
    <th align="center">Daftar laporan</th>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/form-kosong.jpeg" width="240" alt="Form kosong"></td>
    <td align="center"><img src="assets/screenshots/daftar-laporan.jpeg" width="240" alt="Daftar laporan"></td>
  </tr>
  <tr>
    <th align="center">Mode edit</th>
    <th align="center">Konfirmasi hapus</th>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/mode-edit.jpeg" width="240" alt="Mode edit"></td>
    <td align="center"><img src="assets/screenshots/konfirmasi-hapus.jpeg" width="240" alt="Konfirmasi hapus"></td>
  </tr>
</table>

## Deskripsi Tugas

Tugas ini membuat aplikasi yang menerapkan operasi **CRUD** (Create, Read, Update, Delete) pada database lokal SQLite. Pengguna dapat mencatat temuan di lapangan beserta status kondisinya.

Fitur utama:

- **Create**: menambah laporan baru (lokasi, status kondisi, deskripsi). Tanggal dan jam tersimpan otomatis.
- **Read**: menampilkan daftar laporan, yang terbaru di atas.
- **Update**: mengubah laporan yang sudah ada lewat tombol *Edit*.
- **Delete**: menghapus laporan dengan dialog konfirmasi.
- **Validasi**: nama lokasi wajib diisi.
- **Status kondisi** berwarna: `Aman` (hijau), `Perlu Perbaikan` (oranye), `Bahaya` (merah).
- **Offline**: data tersimpan di perangkat (`laporan_lapangan.db`) dan tetap ada setelah aplikasi ditutup.

## Identitas Pembuat

| | |
|---|---|
| **Nama** | Daniel Setiawan |
| **NIM** | 41155050240018 |
| **Program Studi** | Teknik Informatika |
| **Universitas** | Universitas Langlangbuana |

## Teknologi

- React Native + Expo
- TypeScript
- expo-sqlite
- react-native-safe-area-context

## Struktur Proyek

```
laporan-lapangan/
├── assets/
│   └── screenshots/   # screenshot tampilan aplikasi
├── App.tsx            # antarmuka: form input dan daftar laporan
├── database.ts        # inisialisasi database dan fungsi CRUD
└── README.md
```

## Cara Menjalankan (dari GitHub)

Prasyarat: [Node.js](https://nodejs.org) (versi LTS), Git, dan aplikasi **Expo Go** di HP (atau emulator Android/iOS).

1. Clone repositori:

   ```bash
   git clone https://github.com/danielsetiawan2403/Aplikasi-Laporan-Lapangan-berbasis-Mobile.git
   cd Aplikasi-Laporan-Lapangan-berbasis-Mobile
   ```

2. Pasang dependensi:

   ```bash
   npm install
   npx expo install expo-sqlite react-native-safe-area-context
   ```

3. Jalankan aplikasi:

   ```bash
   npx expo start
   ```

4. Buka di perangkat:
   - **HP**: pindai QR code dengan Expo Go (Android) atau kamera (iOS). HP dan komputer harus satu jaringan Wi-Fi.
   - **Emulator Android**: tekan `a` di terminal.
   - **Simulator iOS** (macOS): tekan `i`.

## Cara Penggunaan

1. Isi **Lokasi / Titik Pantau**, pilih **Status Kondisi**, tulis **Catatan**, lalu tekan **Simpan Laporan**.
2. Laporan muncul di daftar di bawah form.
3. Tekan **Edit** pada kartu untuk mengubah data, lalu tekan **Update Laporan** (atau **Batal**).
4. Tekan **Hapus** lalu konfirmasi untuk menghapus laporan.

---

Dibuat oleh **Daniel Setiawan** (NIM 41155050240018) – Teknik Informatika, Universitas Langlangbuana.