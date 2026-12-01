# Luvora Premium

Scrapbook digital interaktif yang dibuat dengan Next.js, TypeScript, Tailwind CSS, dan Framer Motion.

## Menjalankan

1. Gunakan Node.js 20.9 atau yang lebih baru.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`, lalu buka `http://localhost:3000`.

## Mengganti personalisasi

Edit objek `CONFIG` di `src/app/page.tsx`. Semua salinan penerima, pengirim, tanggal, surat, caption foto, timeline, dan pesan penutup disimpan di sana. Musik opsional: letakkan audio milikmu di `public/assets/premium/music/background.mp3`.

## Foto dan aset lokal

Sepuluh foto yang tersedia sudah disalin dengan urutan alfabetis dari `foto/kenangan` ke `public/assets/premium/photos/memory-1.jpg` sampai `memory-10.jpg`. Nama file `.jpg` digunakan karena sumber aslinya JPEG; kode mempertahankan URL aset yang stabil meskipun foto belum tersedia.

Ilustrasi sudah dipetakan ke `decorations/`, `backgrounds/`, `gifts/`, `cake/`, dan `envelope/` di bawah `public/assets/premium/`. File musik opsional belum tersedia, sehingga tombol musik menyediakan petunjuk untuk menambahkannya.

## Personalisasi yang tinggal dilakukan

Nama penerima dan pengirim masih berupa teks contoh karena folder `foto` tidak memuat detailnya. Ubah `recipient` dan `sender` di `CONFIG` untuk mempersonalisasi halaman.

# luvora-project
