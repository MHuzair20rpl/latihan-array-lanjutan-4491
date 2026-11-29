
// 05-perlengkapan-kelas.js

let daftarBarang = [
    "Buku Tulis",
    "Pensil",
    "Penghapus",
    "Spidol"
];

let barangBaru = "Pulpen";
let barangDicari = "Penghapus";
let barangDihapus = "Spidol";

// Menampilkan daftar barang
function tampilkanBarang() {
    if (daftarBarang.length === 0) {
        console.log("Daftar barang kosong.");
        return;
    }

    for (let i = 0; i < daftarBarang.length; i++) {
        console.log((i + 1) + ". " + daftarBarang[i]);
    }
}

// Menampilkan kondisi awal
console.log("=== PENGELOLAAN PERLENGKAPAN KELAS ===");
console.log("\n=== DAFTAR BARANG AWAL ===");
tampilkanBarang();
console.log("Jumlah barang awal: " + daftarBarang.length);

// Tambah Barang
console.log("\n[TAMBAH BARANG]");

if (barangBaru.trim() !== "") {
    daftarBarang.push(barangBaru);
    console.log(barangBaru + " berhasil ditambahkan.");
} else {
    console.log("Penambahan ditolak: nama barang kosong.");
}

// Pencarian Barang
console.log("\n[PENCARIAN BARANG]");

if (daftarBarang.length === 0) {
    console.log("Daftar barang kosong.");
} else {
    let indeks = daftarBarang.indexOf(barangDicari);

    if (indeks !== -1) {
        console.log(
            barangDicari + " ditemukan pada indeks " + indeks + "."
        );
    } else {
        console.log(barangDicari + " tidak ditemukan.");
    }
}

// Hapus Barang
console.log("\n[HAPUS BARANG]");

if (daftarBarang.length === 0) {
    console.log("Penghapusan ditolak: daftar barang kosong.");
} else {
    let indeksHapus = daftarBarang.indexOf(barangDihapus);

    if (indeksHapus !== -1) {
        daftarBarang.splice(indeksHapus, 1);
        console.log(barangDihapus + " berhasil dihapus.");
    } else {
        console.log("Penghapusan ditolak: barang tidak ditemukan.");
    }
}

console.log("Jumlah barang akhir: " + daftarBarang.length);

// Menampilkan daftar terbaru
console.log("\n=== DAFTAR BARANG TERBARU ===");
tampilkanBarang();

// ========================================
// PENGUJIAN TAMBAHAN
// ========================================

console.log("\n=== PENGUJIAN 1: BARANG KOSONG ===");
barangBaru = "";

if (barangBaru.trim() === "") {
    console.log("Penambahan ditolak.");
}

console.log("\n=== PENGUJIAN 2: BARANG TIDAK DITEMUKAN ===");
barangDicari = "Laptop";

if (daftarBarang.includes(barangDicari)) {
    console.log(barangDicari + " ditemukan.");
} else {
    console.log("Barang tidak ditemukan.");
}

console.log("\n=== PENGUJIAN 3: PENGHAPUSAN DITOLAK ===");
barangDihapus = "Monitor";

let indeksMonitor = daftarBarang.indexOf(barangDihapus);

if (indeksMonitor !== -1) {
    daftarBarang.splice(indeksMonitor, 1);
    console.log("Barang berhasil dihapus.");
} else {
    console.log("Penghapusan ditolak.");
}

// Pengujian array kosong secara terpisah
console.log("\n=== PENGUJIAN 4: ARRAY KOSONG ===");

let daftarBarangKosong = [];

if (daftarBarangKosong.length === 0) {
    console.log("Daftar barang kosong.");
} else {
    console.log(daftarBarangKosong);
}

