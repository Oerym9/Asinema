
function selamVer(ad) {
let lang = localStorage.getItem("siteLang") || "tr";
if (lang === "en") {
return "Thank you, " + ad + "! Your message has been checked. It was not sent.";
}
return "Teşekkürler, " + ad + "! Mesajın kontrol edildi. Gönderim yapılmadı.";
}
document.getElementById("iletisimForm").addEventListener("submit", function (olay) {
olay.preventDefault();
let ad = document.getElementById("ad").value;
document.getElementById("mesajSonuc").textContent = selamVer(ad);
});
