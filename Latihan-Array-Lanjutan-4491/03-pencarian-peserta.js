
const pesertaLomba = [
    "Alya",
    "Bintang",
    "Citra",
    "Daffa",
    "Nabila"
];

const namaDicari = "Citra";

console.log("=== PENCARIAN PESERTA LOMBA ===");

console.log("Nama yang dicari:", namaDicari);

if (pesertaLomba.includes(namaDicari)) {
    let indeks = pesertaLomba.indexOf(namaDicari);
    let nomorUrut = indeks + 1;

    console.log("Status: Peserta terdaftar");
    console.log("Indeks:", indeks);
    console.log("Nomor urut:", nomorUrut);

} else {
    console.log("Status: Siswa belum terdaftar");
}
