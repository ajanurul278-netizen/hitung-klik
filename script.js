const tampilanAngka = document.getElementById('angka');
const tombolTambah = document.getElementById('tombol-tambah');
let jumlah = 0;

tombolTambah.addEventListener('click',function() {
    jumlah = jumlah + 1;
    tampilanAngka. innerText = jumlah;
});