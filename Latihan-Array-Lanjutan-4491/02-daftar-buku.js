
const daftarBuku = [
    "HTML Dasar",
    "CSS Dasar",
    "JavaScript Dasar",
    "PHP Dasar"
];

// 1. Menampilkan daftar buku sebelum perubahan
console.log("Daftar buku sebelum perubahan:");
console.log(daftarBuku);

// 2. Mencari indeks CSS Dasar
const indeksCSS = daftarBuku.indexOf("CSS Dasar");
console.log("Indeks CSS Dasar:", indeksCSS);

// 3. Mengganti CSS Dasar menjadi CSS Modern
if (indeksCSS !== -1) {
    daftarBuku.splice(indeksCSS, 1, "CSS Modern");
}

// 4. Menambahkan Git Dasar setelah JavaScript Dasar
const indeksJS = daftarBuku.indexOf("JavaScript Dasar");

if (indeksJS !== -1) {
    daftarBuku.splice(indeksJS + 1, 0, "Git Dasar");
}

// 5. Menghapus PHP Dasar
const indeksPHP = daftarBuku.indexOf("PHP Dasar");

if (indeksPHP !== -1) {
    daftarBuku.splice(indeksPHP, 1);
}

// 6. Menampilkan daftar buku setelah perubahan
console.log("Daftar buku setelah perubahan:");
console.log(daftarBuku);

// 7. Menampilkan jumlah buku
console.log("Jumlah buku tersisa:", daftarBuku.length);

