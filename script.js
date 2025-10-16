// ========================
// Class Pelanggan
// ========================
class Pelanggan {
  constructor(id, nama, nomorTelepon, kendaraanDisewa) {
    this.id = id;
    this.nama = nama;
    this.nomorTelepon = nomorTelepon;
    this.kendaraanDisewa = kendaraanDisewa;
  }

  // Method untuk menampilkan data pelanggan
  tampilkanData() {
    return `
      <tr>
        <td>${this.nama}</td>
        <td>${this.nomorTelepon}</td>
        <td>${this.kendaraanDisewa}</td>
        <td><button onclick="hapusPelanggan(${this.id})">Hapus</button></td>
      </tr>
    `;
  }
}

// ========================
// Array penyimpanan data pelanggan
// ========================
let daftarPelanggan = [];
let idCounter = 1; // untuk memberi id unik

// ========================
// Fungsi untuk menambah pelanggan
// ========================
function tambahPelanggan() {
  const nama = document.getElementById("nama").value.trim();
  const nomor = document.getElementById("nomor").value.trim();
  const kendaraan = document.getElementById("kendaraan").value.trim();

  if (nama === "" || nomor === "" || kendaraan === "") {
    alert("Harap isi semua data pelanggan!");
    return;
  }

  const pelangganBaru = new Pelanggan(idCounter++, nama, nomor, kendaraan);
  daftarPelanggan.push(pelangganBaru);

  tampilkanPelanggan(daftarPelanggan);

  // Kosongkan input
  document.getElementById("nama").value = "";
  document.getElementById("nomor").value = "";
  document.getElementById("kendaraan").value = "";
}

// ========================
// Fungsi untuk menampilkan daftar pelanggan
// ========================
function tampilkanPelanggan(list) {
  let tabel = `
    <table border="1" cellpadding="8">
      <thead>
        <tr>
          <th>Nama</th>
          <th>Nomor Telepon</th>
          <th>Kendaraan Disewa</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
  `;

  if (list.length === 0) {
    tabel += `
      <tr><td colspan="4" style="text-align:center;">Tidak ada data</td></tr>
    `;
  } else {
    list.forEach(p => {
      tabel += p.tampilkanData();
    });
  }

  tabel += "</tbody></table>";

  document.getElementById("daftarPelanggan").innerHTML = tabel;
}

// ========================
// Fungsi untuk menghapus pelanggan berdasarkan id
// ========================
function hapusPelanggan(id) {
  daftarPelanggan = daftarPelanggan.filter(p => p.id !== id);
  tampilkanPelanggan(daftarPelanggan);
}

// ========================
// Fungsi untuk filter pelanggan berdasarkan jenis kendaraan
// ========================
function filterPelanggan() {
  const kataKunci = document.getElementById("filterKendaraan").value.trim().toLowerCase();
  const hasilFilter = daftarPelanggan.filter(p =>
    p.kendaraanDisewa.toLowerCase().includes(kataKunci)
  );

  tampilkanPelanggan(hasilFilter);
}

// ========================
// Fungsi reset filter
// ========================
function resetFilter() {
  document.getElementById("filterKendaraan").value = "";
  tampilkanPelanggan(daftarPelanggan);
}
