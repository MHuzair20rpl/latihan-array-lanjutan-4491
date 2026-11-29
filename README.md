# latihan-array-lanjutan-4491
# data siswa
Nama: M. Huzair wahyudi
Kelas: XI RPL 2
NIS:4491
# 01
# deskripsi
Program ini merupakan latihan JavaScript menggunakan Array untuk mengelola antrean siswa. Program menerapkan beberapa method Array, yaitu push(), unshift(), shift(), pop(), dan length.

# Data Awal

Antrean siswa pada awal program:

Andi

Budi

Citra

# Proses Program

Menambahkan Deni (push)
Menambahkan nama Deni ke bagian akhir antrean.

Menambahkan Eka (unshift)
Menambahkan nama Eka ke bagian awal antrean.

Menghapus Siswa Pertama (shift)
Menghapus dan menampilkan nama siswa pertama yang dipanggil, kemudian menghapus satu siswa berikutnya.

Menghapus Siswa Terakhir (pop)
Menghapus dan menampilkan nama siswa terakhir dalam antrean.

Menampilkan Antrean (console.log)
Menampilkan daftar siswa yang masih tersisa dan jumlah siswa dalam antrean menggunakan length.

# Kesimpulan

Program ini menunjukkan cara menggunakan Array dalam JavaScript untuk mengelola antrean siswa, mulai dari menambahkan, menghapus, hingga menampilkan data dan jumlah siswa yang tersisa.

# 02
# deskripsi

## Deskripsi
Program ini digunakan untuk mengelola daftar buku pemrograman pada perpustakaan jurusan RPL. Program memanfaatkan method JavaScript `indexOf()` dan `splice()` untuk mencari, mengganti, menambahkan, serta menghapus data buku.

## Data Awal
Daftar buku sebelum perubahan:

1. HTML Dasar
2. CSS Dasar
3. JavaScript Dasar
4. PHP Dasar

## Fitur Program
1. Menampilkan seluruh daftar buku sebelum perubahan.
2. Mencari indeks buku "CSS Dasar" menggunakan `indexOf()`.
3. Mengganti "CSS Dasar" menjadi "CSS Modern" menggunakan `splice()`.
4. Menambahkan "Git Dasar" setelah "JavaScript Dasar" menggunakan `splice()`.
5. Menghapus "PHP Dasar" menggunakan `splice()`.
6. Menampilkan daftar buku setelah perubahan.
7. Menampilkan jumlah buku yang tersisa.


## Cara Menjalankan
1. Buka file JavaScript menggunakan Visual Studio Code atau editor lainnya.
2. Pastikan Node.js sudah terpasang.
3. Buka terminal pada folder tempat file disimpan.
4. Jalankan perintah berikut:



## Kesimpulan
Program ini dapat mengelola daftar buku pemrograman dengan menggunakan `indexOf()` untuk menemukan posisi buku dan `splice()` untuk melakukan perubahan data. Program juga memastikan indeks ditemukan sebelum melakukan perubahan agar tidak terjadi kesalahan dalam pengelolaan array.

# 03

## Deskripsi
Program ini digunakan untuk mencari peserta yang terdaftar dalam sebuah lomba. Program memanfaatkan array dan beberapa method JavaScript, yaitu `includes()` dan `indexOf()`.

## Data Peserta
Daftar peserta lomba:
1. Alya
2. Bintang
3. Citra
4. Daffa
5. Nabila

Nama yang dicari adalah **Citra**.

## Fitur Program
1. Menampilkan judul pencarian peserta lomba.
2. Menampilkan nama peserta yang dicari.
3. Mengecek keberadaan nama menggunakan `includes()`.
4. Mencari posisi peserta menggunakan `indexOf()`.
5. Menghitung nomor urut peserta dengan menambahkan 1 pada indeks.
6. Menampilkan status jika peserta ditemukan atau belum terdaftar.

## Method yang Digunakan

- **`includes()`**: Memeriksa apakah nama peserta terdapat dalam array.
- **`indexOf()`**: Mencari indeks atau posisi nama peserta dalam array.
- **`console.log()`**: Menampilkan hasil program ke console.

## Contoh Output

```text
=== PENCARIAN PESERTA LOMBA ===
Nama yang dicari: Citra
Status: Peserta terdaftar
Indeks: 2
Nomor urut: 3
```

## Cara Menjalankan
1. Buka file JavaScript di Visual Studio Code atau editor lainnya.
2. Pastikan Node.js sudah terpasang.
3. Buka terminal pada folder tempat file disimpan.
4. Jalankan perintah:

## Kesimpulan
Program ini dapat mencari peserta lomba berdasarkan nama yang dimasukkan. Dengan menggunakan `includes()` dan `indexOf()`, program dapat mengetahui apakah peserta terdaftar serta menampilkan indeks dan nomor urut peserta.

# 04
# Deskripsi

Program ini digunakan untuk mengolah daftar nilai ulangan siswa dan menghitung jumlah siswa yang tuntas serta belum tuntas berdasarkan batas nilai yang telah ditentukan.

## Data Nilai
Daftar nilai ulangan siswa:

1. Siswa 1: 78
2. Siswa 2: 60
3. Siswa 3: 95
4. Siswa 4: 72
5. Siswa 5: 88
6. Siswa 6: 75

Batas ketuntasan adalah 75.

## Fitur Program
1. Menampilkan seluruh nilai ulangan siswa.
2. Memeriksa nilai setiap siswa berdasarkan batas ketuntasan.
3. Menghitung jumlah siswa yang tuntas.
4. Menghitung jumlah siswa yang belum tuntas.
5. Menampilkan rekapitulasi hasil nilai ulangan.

## Method dan Perintah yang Digunakan

- **`length`**: Mengetahui jumlah siswa dalam array.
- **`for`**: Mengulang proses untuk menampilkan seluruh nilai siswa.
- **`for...of`**: Memeriksa nilai setiap siswa.
- **`if...else`**: Menentukan status ketuntasan siswa.
- **`++`**: Menambahkan jumlah siswa yang tuntas atau belum tuntas.
- **`console.log()`**: Menampilkan hasil program ke console.

## Ketentuan Penilaian

- Nilai minimal 75 dinyatakan tuntas.
- Nilai di bawah 75 dinyatakan belum tuntas.

## Contoh Output

```text
=== DAFTAR NILAI ULANGAN ===
Siswa 1: 78
Siswa 2: 60
Siswa 3: 95
Siswa 4: 72
Siswa 5: 88
Siswa 6: 75

=== REKAPITULASI ===
Jumlah Siswa: 6
Jumlah Tuntas: 4
Jumlah Belum Tuntas: 2
```

## Cara Menjalankan
1. Buka file JavaScript menggunakan Visual Studio atau editor lainnya.
2. Pastikan Node.js sudah terpasang.
3. Buka terminal pada folder tempat file disimpan.
4. Jalankan perintah:


## Kesimpulan
Program ini dapat mengolah nilai ulangan siswa secara otomatis menggunakan perulangan dan percabangan JavaScript. Hasil pengolahan menampilkan jumlah siswa yang tuntas dan belum tuntas berdasarkan batas nilai 75.

# 05
## Deskripsi
Program ini digunakan untuk mengelola perlengkapan kelas. Program dapat menampilkan daftar barang, menambahkan barang baru, mencari barang, dan menghapus barang menggunakan array JavaScript.

## Data Awal
Daftar perlengkapan kelas:

1. Buku Tulis
2. Pensil
3. Penghapus
4. Spidol

## Fitur Program
1. Menampilkan seluruh daftar perlengkapan kelas sebelum perubahan.
2. Menambahkan barang baru, yaitu Pulpen.
3. Mencari barang Penghapus menggunakan `includes()` dan `indexOf()`.
4. Menghapus barang Spidol menggunakan `splice()`.
5. Menampilkan daftar barang setelah perubahan.
6. Menampilkan jumlah barang.
7. Memeriksa kondisi array kosong.
8. Menangani barang yang tidak ditemukan dan input kosong.

## Method dan Perintah yang Digunakan

- **`push()`**: Menambahkan barang baru ke dalam array.
- **`includes()`**: Memeriksa apakah barang terdapat dalam array.
- **`indexOf()`**: Mencari posisi atau indeks barang.
- **`splice()`**: Menghapus barang dari array.
- **`length`**: Menghitung jumlah barang.
- **`if...else`**: Memeriksa kondisi tertentu.
- **`console.log()`**: Menampilkan hasil program ke console.

## Contoh Output

```text
=== PENGELOLAAN PERLENGKAPAN KELAS ===

Daftar barang sebelum perubahan:
Buku Tulis
Pensil
Penghapus
