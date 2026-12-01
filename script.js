//Warna tiap jurusan (object)
const warna = {
  "Sistem Informasi": "#7b4fc9",
  "Teknik Informatika": "#2f80ed",
  "Desain Komunikasi Visual": "#e0559a",
  "Teknik Sipil": "#e8730c"
};

//Data alumni: array berisi object
const alumni = [
  { nama: "Lusi Mutiara Indah", jurusan: "Sistem Informasi", lulus: 2022, pekerjaan: "System Analyst" },
  { nama: "Adelya Samratul F", jurusan: "Sistem Informasi", lulus: 2023, pekerjaan: "Data Analyst" },
  { nama: "Melati Izzati", jurusan: "Teknik Informatika", lulus: 2022, pekerjaan: "Network Engineer" },
  { nama: "Asep Saepullah", jurusan: "Teknik Informatika", lulus: 2023, pekerjaan: "Mobile Developer" },
  { nama: "Alya Putri", jurusan: "Desain Komunikasi Visual", lulus: 2022, pekerjaan: "Ilustrator" },
  { nama: "Daffa Abiyyu", jurusan: "Teknik Sipil", lulus: 2022, pekerjaan: "Perencana Struktur" },
];

//Mengambil elemen dari HTML
const daftar = document.getElementById("daftar");
const cari = document.getElementById("cari");
const urut = document.getElementById("urut");
const info = document.getElementById("info");
const filter = document.getElementById("filter");

let jurusanAktif = "Semua";
let kataCari = "";

//Tombol filter jurusan
function buatChip(nama) {
  const tombol = document.createElement("button");
  tombol.className = "chip";
  tombol.textContent = nama;
  tombol.addEventListener("click", function () {
    jurusanAktif = nama;
    terapkan();
  });
  filter.appendChild(tombol);
}
buatChip("Semua");
Object.keys(warna).forEach(buatChip);

//Kartu alumni
function tampilkan(data) {
  if (data.length === 0) {
    daftar.innerHTML = '<p class="kosong">😕 Alumni tidak ditemukan.</p>';
  } else {
    daftar.innerHTML = data.map((a, i) => {
      const inisial = a.nama.split(" ").map(kata => kata[0]).join("");
      return `
        <div class="kartu" style="--warna:${warna[a.jurusan]}; animation-delay:${i * 0.05}s">
          <div class="avatar">${inisial}</div>
          <h3>${a.nama}</h3>
          <span class="label">${a.jurusan}</span>
          <p class="kerja">${a.pekerjaan}</p>
          <p class="lulus">Lulus ${a.lulus}</p>
        </div>`;
    }).join("");
  }
  info.textContent = "Menampilkan " + data.length + " dari " + alumni.length + " alumni";
}

//Menyaring (jurusan + pencarian) lalu mengurutkan
function terapkan() {
  const hasil = alumni.filter(a => {
    const cocokJurusan = jurusanAktif === "Semua" || a.jurusan === jurusanAktif;
    const cocokCari = (a.nama + " " + a.jurusan).toLowerCase().includes(kataCari);
    return cocokJurusan && cocokCari;
  });

  if (urut.value === "terbaru") {
    hasil.sort((a, b) => b.lulus - a.lulus || a.nama.localeCompare(b.nama));
  } else {
    hasil.sort((a, b) => a.nama.localeCompare(b.nama));
  }

  document.querySelectorAll(".chip").forEach(c => {
    c.classList.toggle("aktif", c.textContent === jurusanAktif);
  });
  tampilkan(hasil);
}

cari.addEventListener("input", function () {
  kataCari = cari.value.toLowerCase().trim();
  terapkan();
});
urut.addEventListener("change", terapkan);

//Angka statistik berhitung naik
function hitung(id, target) {
  const el = document.getElementById(id);
  let n = 0;
  const timer = setInterval(function () {
    n++;
    el.textContent = n;
    if (n >= target) clearInterval(timer);
  }, 80);
}
hitung("stat-total", alumni.length);
hitung("stat-jurusan", Object.keys(warna).length);
hitung("stat-angkatan", new Set(alumni.map(a => a.lulus)).size);

terapkan();