
const filmVerileri = {
avengers: {
ad: "Avengers: Doomsday",
fiyat: 240,
koltuklar: [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0]
},
dune: {
ad: "Dune: Çöl Gezegeni Bölüm Üç",
fiyat: 260,
koltuklar: [1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0]
},
werwulf: {
ad: "Werwulf",
fiyat: 210,
// Tüm koltuklar dolu (boş sandalye yok örneği)
koltuklar: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
},
nazik: {
ad: "Nazik Canavar",
fiyat: 195,
koltuklar: [0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0]
},
murekkep: {
ad: "Mürekkep",
fiyat: 185,
koltuklar: [1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0]
}
};

let seciliKoltuklar = [];
let indirimUygulandi = false;

function kisiSayisiniAl() {
const input = document.getElementById("kisiSayisi");
let deger = parseInt(input.value, 10);
if (isNaN(deger) || deger < 1) deger = 1;
if (deger > 16) deger = 16;
return deger;
}

function fiyatiGuncelle() {
const film = filmVerileri[document.getElementById("filmSecim").value];
const kisiSayisi = kisiSayisiniAl();
let toplam = film.fiyat * kisiSayisi;

document.getElementById("biletFiyat").textContent = film.fiyat + " TL";

if (indirimUygulandi) {
const indirimliToplam = toplam * 0.85;
const formatli = Number.isInteger(indirimliToplam) ? indirimliToplam : indirimliToplam.toFixed(2);
document.getElementById("toplamFiyat").textContent = formatli + " TL (%15 indirimli)";
} else {
document.getElementById("toplamFiyat").textContent = toplam + " TL";
}
}

function koltukSayaciniGuncelle() {
const kisiSayisi = kisiSayisiniAl();
document.getElementById("koltukSayac").textContent =
"Seçilen koltuk: " + seciliKoltuklar.length + " / " + kisiSayisi;
}

function filmBilgisiniGuncelle() {
const filmKey = document.getElementById("filmSecim").value;
const film = filmVerileri[filmKey];


const bosSayisi = film.koltuklar.filter(k => k === 0).length;
const durumEl = document.getElementById("koltukDurum");

if (bosSayisi > 0) {
durumEl.className = "koltuk-durum-rozet durum-bos";
durumEl.textContent = "Boş koltuk var (" + bosSayisi + " boş)";
} else {
durumEl.className = "koltuk-durum-rozet durum-dolu";
durumEl.textContent = "Boş koltuk yok (Dolu)";
}


seciliKoltuklar = [];
document.getElementById("biletSonuc").textContent = "";

const harita = document.getElementById("koltukHaritasi");
harita.innerHTML = "";

film.koltuklar.forEach((durum, index) => {
const koltukNo = index + 1;
const btn = document.createElement("button");
btn.type = "button";
btn.className = "koltuk-buton " + (durum === 1 ? "koltuk-dolu" : "koltuk-bos");
btn.textContent = koltukNo;
btn.disabled = durum === 1;

if (durum === 0) {
btn.addEventListener("click", () => {
const kisiSayisi = kisiSayisiniAl();
const sonucEl = document.getElementById("biletSonuc");
sonucEl.textContent = "";

if (seciliKoltuklar.includes(koltukNo)) {
// Seçimi kaldır
seciliKoltuklar = seciliKoltuklar.filter(no => no !== koltukNo);
btn.classList.remove("koltuk-secili");
} else {
if (seciliKoltuklar.length >= kisiSayisi) {
sonucEl.textContent =
"En fazla " + kisiSayisi + " adet koltuk seçebilirsiniz.";
return;
}
seciliKoltuklar.push(koltukNo);
btn.classList.add("koltuk-secili");
}
koltukSayaciniGuncelle();
});
}
harita.appendChild(btn);
});

fiyatiGuncelle();
koltukSayaciniGuncelle();
}

document.addEventListener("DOMContentLoaded", () => {
const secim = document.getElementById("filmSecim");
const kisiInput = document.getElementById("kisiSayisi");
const indirimInput = document.getElementById("indirimKodu");
const indirimBtn = document.getElementById("indirimBtn");
const indirimMesaj = document.getElementById("indirimMesaj");
const biletAlBtn = document.getElementById("biletAlBtn");

if (secim) {
secim.addEventListener("change", filmBilgisiniGuncelle);
filmBilgisiniGuncelle();
}

if (kisiInput) {
kisiInput.addEventListener("input", () => {
const kisiSayisi = kisiSayisiniAl();
// Kişi sayısı azalırsa fazla seçilen koltukları bırak
if (seciliKoltuklar.length > kisiSayisi) {
seciliKoltuklar = seciliKoltuklar.slice(0, kisiSayisi);
document.querySelectorAll("#koltukHaritasi .koltuk-buton").forEach(btn => {
const no = parseInt(btn.textContent, 10);
btn.classList.toggle("koltuk-secili", seciliKoltuklar.includes(no));
});
}
fiyatiGuncelle();
koltukSayaciniGuncelle();
});
}

if (indirimBtn) {
indirimBtn.addEventListener("click", () => {
const kod = indirimInput.value.trim().toLocaleUpperCase("tr-TR");
if (kod === "SİNEMA") {
indirimUygulandi = true;
indirimMesaj.className = "indirim-mesaj ok";
indirimMesaj.textContent = "SİNEMA kodu uygulandı! %15 indirim eklendi.";
} else {
indirimUygulandi = false;
indirimMesaj.className = "indirim-mesaj err";
indirimMesaj.textContent = "Geçersiz indirim kodu.";
}
fiyatiGuncelle();
});
}

if (biletAlBtn) {
biletAlBtn.addEventListener("click", () => {
const film = filmVerileri[secim.value];
const kisiSayisi = kisiSayisiniAl();
const bosSayisi = film.koltuklar.filter(k => k === 0).length;
const sonucEl = document.getElementById("biletSonuc");

if (bosSayisi === 0) {
sonucEl.textContent = "Üzgünüz, bu filmde boş koltuk kalmamıştır.";
return;
}
if (bosSayisi < kisiSayisi) {
sonucEl.textContent =
"Bu filmde " + kisiSayisi + " kişi için yeterli boş koltuk yok (Kalan: " + bosSayisi + ").";
return;
}
if (seciliKoltuklar.length !== kisiSayisi) {
sonucEl.textContent =
"Lütfen kişi sayısı kadar (" + kisiSayisi + " adet) koltuk seçiniz.";
return;
}

let toplam = film.fiyat * kisiSayisi;
if (indirimUygulandi) {
const indirimli = toplam * 0.85;
toplam = Number.isInteger(indirimli) ? indirimli : indirimli.toFixed(2);
}

const siraliKoltuklar = [...seciliKoltuklar].sort((a, b) => a - b).join(", ");
sonucEl.textContent =
film.ad + " için " + kisiSayisi + " kişilik rezervasyon onaylandı! " +
"Koltuklar: " + siraliKoltuklar + " • Toplam: " + toplam + " TL" +
(indirimUygulandi ? " (%15 indirimli)" : "") + ".";
});
}
});
