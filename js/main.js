// UBAH DI SINI: nomor WhatsApp toko, format 62812xxxxxxx (tanpa + atau 0 di depan)
const NOMOR_WA = "6285121387741";

// UBAH DI SINI: data produk. Isi harga, contoh: harga: "Rp35.000"
const PRODUK = [
  { id: "foam", nama: "Gokil Foam Shampoo", kat: "sabun", warna: "var(--p-foam)", harga: "Rp28.000", fitur: ["Aman, pH balance", "Mengandung wax", "Tidak merusak body"], bonus: ["Spons", "Microfiber edgeless 40x40", "Garansi ganti baru", "Stiker"] },
  { id: "degreaser", nama: "Gokil Degreaser", kat: "sabun", warna: "var(--p-degreaser)", harga: "Rp20.000", fitur: ["Mengangkat kotoran dengan mudah", "Mengembalikan warna asli mesin", "Untuk semua bagian mesin kendaraan"], bonus: [] },
  { id: "sparkle", nama: "Gokil Sparkle Spray", kat: "kilap", warna: "var(--p-sparkle)", harga: "Rp22.000", fitur: ["Memberikan efek hydrophobic", "Semi coating", "Aman untuk cat apa pun"], bonus: ["Sarung tangan", "Microfiber 30x30", "Garansi ganti baru", "Stiker"] },
  { id: "lubricating", nama: "Gokil Lubricating", kat: "kilap", warna: "var(--p-lubricating)", harga: "Rp22.000", fitur: ["Mengembalikan efek kinclong pada body", "Efek daun talas", "Menghitamkan body kasar yang kusam"], bonus: ["Sarung tangan", "Spons pad", "Garansi ganti baru", "Stiker"] },
  { id: "glass", nama: "Gokil Glassphobic", kat: "kilap", warna: "var(--p-glass)", harga: "Rp30.000", fitur: ["Menghilangkan noda bekas air", "Water repellent, efek daun talas", "Mencegah munculnya jamur"], bonus: ["Sarung tangan", "Microfiber 30x30", "Garansi ganti baru", "Stiker"] },
  { id: "tire", nama: "Gokil Tire Glow", kat: "kilap", warna: "var(--p-tire)", harga: "Rp33.000", fitur: ["Pengkilap ban kendaraan", "Proteksi pada ban", "Meningkatkan umur ban"], bonus: ["Sarung tangan", "Spons pad", "Garansi ganti baru", "Stiker"] },
  { id: "mf30", nama: "Microfiber 30x30", kat: "kain", warna: "var(--p-tire)", harga: "Rp25.000", fitur: ["Kain lap ukuran 30x30"], bonus: [] },
  { id: "mf40", nama: "Microfiber edgeless 40x40", kat: "kain", warna: "var(--p-tire)", harga: "Rp40.000", fitur: ["Kain pengering tanpa jahitan tepi", "500 GSM, 40x40 cm", "2 sisi"], bonus: [] },
  { id: "spons", nama: "Wash Spons", kat: "alat", warna: "var(--p-degreaser)", harga: "Rp18.000", fitur: ["Spons cuci kendaraan", "Isi 1 pcs"], bonus: [] },
  { id: "sarungtangan", nama: "Sarung Tangan", kat: "alat", warna: "var(--p-tire)", harga: "Rp10.000", fitur: ["Sarung tangan pelindung serba guna", "Isi 1 pcs"], bonus: [] },
  { id: "sponspad", nama: "Spons Pad Applicator", kat: "alat", warna: "var(--p-tire)", harga: "Rp10.000", fitur: ["Aplikator untuk wax, poles, detailing", "Isi 1 pcs"], bonus: [] }
];

// UBAH DI SINI: paket hemat. "isi" berisi id produk dari daftar PRODUK di atas.
// Harga paket = jumlah harga satuan dikurangi diskon, dibulatkan ke ribuan terdekat.
// Ubah DISKON_BUNDLE untuk semua paket, atau tulis diskon: 15 pada satu paket saja.
const DISKON_BUNDLE = 10; // persen
const BUNDLE = [
  { id: "b1", nama: "Gokil Bundle Pack V1", isi: ["foam", "lubricating", "spons", "mf40", "sponspad"] },
  { id: "b2", nama: "Gokil Bundle Pack V2", isi: ["foam", "sparkle", "spons", "mf40", "sarungtangan"] },
  { id: "b3", nama: "Gokil Bundle Pack V3", isi: ["foam", "sparkle", "lubricating", "mf40", "spons", "sponspad", "sarungtangan"] },
  { id: "b4", nama: "Gokil Bundle Pack V4", isi: ["foam", "lubricating", "tire", "mf40", "spons", "sponspad", "sarungtangan"] }
];

// Foto produk: .webp, kecuali yang didaftarkan di sini
const FOTO_KHUSUS = { degreaser: "img/degreaser.png" };
const foto = id => FOTO_KHUSUS[id] || `img/${id}.webp`;
const $ = s => document.querySelector(s);
const cari = id => PRODUK.find(p => p.id === id) || BUNDLE.find(b => b.id === id);
const hargaTeks = p => p.harga || "Harga via WhatsApp";
const linkWA = teks => `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`;

// "Rp28.000" -> 28000
const angka = teks => Number(String(teks).replace(/\D/g, ""));
// 28000 -> "Rp28.000"
const rupiah = n => "Rp" + n.toLocaleString("id-ID");

// Hitung harga tiap paket dari harga satuan
BUNDLE.forEach(b => {
  const barang = b.isi.map(id => PRODUK.find(p => p.id === id));
  b.normal = barang.reduce((jml, p) => jml + angka(p.harga), 0);
  const lengkap = barang.every(p => p.harga);
  const diskon = b.diskon ?? DISKON_BUNDLE;
  b.harga = lengkap ? rupiah(Math.round(b.normal * (100 - diskon) / 100 / 1000) * 1000) : "";
  b.hemat = lengkap ? b.normal - angka(b.harga) : 0;
});

let keranjang = {};
try { keranjang = JSON.parse(localStorage.getItem("keranjang")) || {}; } catch (e) { }
Object.keys(keranjang).forEach(id => { if (!cari(id)) delete keranjang[id]; });

// Animasi muncul saat digulir (konten tetap terlihat tanpa JavaScript)
const io = ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches)
  ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("naik"); io.unobserve(x.target); } }), { threshold: .1 })
  : null;
const amati = el => { if (io) io.observe(el); };

// ---- Paket hemat ----
$("#paket-daftar").innerHTML = BUNDLE.map(b => {
  const barang = b.isi.map(id => PRODUK.find(p => p.id === id));
  return `
  <div class="col-12 col-sm-6 col-lg-3">
    <article class="produk paket-kartu">
      <img class="poster" src="img/paket-${b.id}.webp" alt="${b.nama}: ${barang.map(p => p.nama).join(", ")}" width="800" height="800" loading="lazy">
      <h3>${b.nama}</h3>
      <ul class="isi-paket">${barang.map(p => `<li>${p.nama}</li>`).join("")}</ul>
      <p class="harga">${b.harga
      ? `<s>${rupiah(b.normal)}</s> <strong>${b.harga}</strong><span class="hemat">Hemat ${rupiah(b.hemat)}</span>`
      : "Harga via WhatsApp"}</p>
      <button type="button" class="btn btn-brand w-100" data-tambah="${b.id}">Tambah paket</button>
    </article>
  </div>`;
}).join("");

// ---- Etalase: filter, cari, urut ----
let katAktif = "semua", kata = "", urut = "default";
const NAMA_KAT = { sabun: "sabun pembersih", kilap: "pengkilap pelindung", kain: "microfiber kain", alat: "perlengkapan alat" };
const harga = p => angka(p.harga);
// Produk tanpa harga selalu di urutan paling bawah
const bandingkan = {
  termurah: (a, b) => { const x = harga(a) || Infinity, y = harga(b) || Infinity; return x === y ? 0 : x - y; },
  termahal: (a, b) => { const x = harga(a) || -Infinity, y = harga(b) || -Infinity; return x === y ? 0 : y - x; },
  nama: (a, b) => a.nama.replace("Gokil ", "").localeCompare(b.nama.replace("Gokil ", ""), "id")
};

function gambarDaftar() {
  const q = kata.trim().toLowerCase();
  const hasil = PRODUK
    .filter(p => katAktif === "semua" || p.kat === katAktif)
    .filter(p => !q || [p.nama, ...p.fitur, NAMA_KAT[p.kat]].join(" ").toLowerCase().includes(q));
  if (bandingkan[urut]) hasil.sort(bandingkan[urut]);
  $("#daftar").innerHTML = hasil.map(p => `
  <div class="col-6 col-lg-3 item" data-kat="${p.kat}">
    <article class="produk" style="--warna:${p.warna}">
      <button type="button" class="foto" data-detail="${p.id}" aria-label="Detail ${p.nama}"><img src="${foto(p.id)}" alt="${p.nama}" loading="lazy"></button>
      <h3>${p.nama}</h3>
      <p>${p.fitur[0]}</p>
      <p class="harga">${hargaTeks(p)}</p>
      <button type="button" class="btn btn-brand w-100" data-tambah="${p.id}">Tambah ke keranjang</button>
    </article>
  </div>`).join("");
  $("#kosongcari").hidden = hasil.length > 0;
  $("#hasil").textContent = (q || katAktif !== "semua") ? `${hasil.length} produk ditemukan` : "";
  document.querySelectorAll("#daftar .produk").forEach(amati);
}

$("#tabel-bonus").innerHTML = PRODUK.filter(p => p.bonus.length)
  .map(p => `<tr><th scope="row">${p.nama.replace("Gokil ", "")}</th><td>${p.bonus.join(", ")}</td></tr>`).join("");

// Pemilih botol di hero
const botol = $("#botol"), stage = $(".stage");
const hero = PRODUK.filter(p => p.kat === "sabun" || p.kat === "kilap");
$("#picker").innerHTML = hero.map((p, i) => `<button type="button" data-hero="${p.id}" aria-pressed="${i === 0}" style="--warna:${p.warna}">${p.nama.replace("Gokil ", "")}</button>`).join("");
function tampil(id) {
  const p = cari(id);
  botol.src = foto(id); botol.alt = "Botol " + p.nama;
  stage.style.setProperty("--warna", p.warna);
  botol.classList.remove("masuk"); void botol.offsetWidth; botol.classList.add("masuk");
  document.querySelectorAll("[data-hero]").forEach(b => b.setAttribute("aria-pressed", b.dataset.hero === id));
}

// ---- Keranjang ----
// jumlahkan harga x banyaknya
const hitungTotal = () => Object.keys(keranjang)
  .reduce((jml, id) => jml + angka(cari(id).harga) * keranjang[id], 0);

function gambarKeranjang() {
  const ids = Object.keys(keranjang);
  $("#jumlah").textContent = ids.reduce((n, id) => n + keranjang[id], 0);
  $("#isi").innerHTML = ids.map(id => `<li><span>${cari(id).nama}</span><span class="qty"><button type="button" data-kurang="${id}" aria-label="Kurangi ${cari(id).nama}">−</button><b>${keranjang[id]}</b><button type="button" data-plus="${id}" aria-label="Tambah ${cari(id).nama}">+</button></span></li>`).join("");
  $("#total").textContent = ids.length ? "Total: " + rupiah(hitungTotal()) : "";
  $("#kosong").hidden = ids.length > 0;
  $("#form-pesan").hidden = ids.length === 0;
  try { localStorage.setItem("keranjang", JSON.stringify(keranjang)); } catch (e) { }
}
let timer;
function info(teks) {
  const el = $("#info"); el.textContent = teks; el.classList.add("on");
  clearTimeout(timer); timer = setTimeout(() => el.classList.remove("on"), 2500);
}
function kirimWA(teks) {
  if (!NOMOR_WA) return info("Nomor WhatsApp belum diisi di js/main.js");
  window.open(linkWA(teks), "_blank", "noopener");
}

// ---- Form data pemesan ----
const form = $("#form-pesan");
const metode = () => form.elements.metode.value;
function aturAlamat() {
  const kirim = metode() === "kirim";
  $("#grup-alamat").hidden = !kirim;
  form.elements.alamat.required = kirim;
}
try {
  const d = JSON.parse(localStorage.getItem("pembeli")) || {};
  if (d.nama) form.elements.nama.value = d.nama;
  if (d.alamat) form.elements.alamat.value = d.alamat;
  if (d.metode === "ambil") $("#f-ambil").checked = true;
} catch (e) { }
aturAlamat();
form.addEventListener("input", () => {
  aturAlamat();
  try {
    localStorage.setItem("pembeli", JSON.stringify({ nama: form.elements.nama.value, alamat: form.elements.alamat.value, metode: metode() }));
  } catch (e) { }
});
function susunPesan() {
  const baris = Object.keys(keranjang).map(id => {
    const p = cari(id);
    const isi = p.isi ? " (" + p.isi.map(i => cari(i).nama.replace("Gokil ", "")).join(", ") + ")" : "";
    return `- ${p.nama} x${keranjang[id]}${isi}`;
  });
  const kirim = metode() === "kirim";
  const catatan = form.elements.catatan.value.trim();
  return "Halo ScoootsMotocare, saya mau pesan:\n" + baris.join("\n")
    + "\nTotal: " + rupiah(hitungTotal()) + (kirim ? " (belum termasuk ongkir)" : "")
    + "\n\nNama: " + form.elements.nama.value.trim()
    + "\nPengambilan: " + (kirim ? "Dikirim ke alamat" : "Ambil di tempat")
    + (kirim ? "\nAlamat: " + form.elements.alamat.value.trim() : "")
    + (catatan ? "\nCatatan: " + catatan : "");
}
form.addEventListener("submit", e => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    form.querySelector(":invalid")?.focus();
    return;
  }
  kirimWA(susunPesan());
});
$("#hapus-data").addEventListener("click", () => {
  try { localStorage.removeItem("pembeli"); } catch (e) { }
  form.reset(); form.classList.remove("was-validated"); aturAlamat();
  info("Data tersimpan dihapus");
});

// ---- Klik umum ----
let dipilih;
document.addEventListener("click", e => {
  const t = e.target.closest("button, a"); if (!t) return;
  const d = t.dataset;
  if (d.hero) tampil(d.hero);
  if (d.tambah || d.plus) { const id = d.tambah || d.plus; keranjang[id] = (keranjang[id] || 0) + 1; gambarKeranjang(); if (d.tambah) info(cari(id).nama + " masuk keranjang"); }
  if (d.kurang) { if (--keranjang[d.kurang] <= 0) delete keranjang[d.kurang]; gambarKeranjang(); }
  if (d.f) {
    document.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b === t));
    katAktif = d.f; gambarDaftar();
  }
  if (d.detail) {
    const p = cari(d.detail); dipilih = p.id;
    $("#d-nama").textContent = p.nama; $("#d-img").src = foto(p.id); $("#d-img").alt = p.nama;
    $("#d-fitur").innerHTML = p.fitur.map(f => `<li>${f}</li>`).join("");
    $("#d-bonus").textContent = p.bonus.length ? "Bonus: " + p.bonus.join(", ") : "";
    bootstrap.Modal.getOrCreateInstance($("#detail")).show();
  }
  if (t.id === "d-tambah") { keranjang[dipilih] = (keranjang[dipilih] || 0) + 1; gambarKeranjang(); info(cari(dipilih).nama + " masuk keranjang"); }
  if (t.dataset.wa) { e.preventDefault(); kirimWA(t.dataset.wa); }
});
$("#cari").addEventListener("input", e => { kata = e.target.value; gambarDaftar(); });
$("#urut").addEventListener("change", e => { urut = e.target.value; gambarDaftar(); });
// Tutup menu ponsel setelah memilih tautan
document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () => bootstrap.Collapse.getInstance($("#menu"))?.hide()));
$("#tahun").textContent = new Date().getFullYear();
gambarDaftar();
gambarKeranjang();
tampil("foam");
document.querySelectorAll(".paket-kartu, .steps li, .cloth").forEach(amati);

// ---- Aplikasi (PWA): service worker dan tombol pasang ----
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { }));
}
let tawaranPasang;
const kotakPasang = $("#kotak-pasang");
const sudahDitutup = () => { try { return sessionStorage.getItem("tutupPasang") === "1"; } catch (e) { return false; } };
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); tawaranPasang = e;
  if (!sudahDitutup()) kotakPasang.hidden = false;
});
$("#pasang").addEventListener("click", async () => {
  if (!tawaranPasang) return;
  tawaranPasang.prompt(); await tawaranPasang.userChoice;
  tawaranPasang = null; kotakPasang.hidden = true;
});
// Tombol tutup: tawaran hilang sampai tab ditutup
$("#tutup-pasang").addEventListener("click", () => {
  kotakPasang.hidden = true;
  try { sessionStorage.setItem("tutupPasang", "1"); } catch (e) { }
});
window.addEventListener("appinstalled", () => { kotakPasang.hidden = true; });
