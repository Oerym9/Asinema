
document.getElementById("planBtn").onclick = function () {
let liste = document.getElementById("hedefListesi");
let lang = localStorage.getItem("siteLang") || "tr";
liste.innerHTML = "";
for (let i = 1; i <= 5; i++) {
let li = document.createElement("li");
if (lang === "en") {
li.textContent = "Day " + i + ": Write code for 30 minutes.";
} else {
li.textContent = i + ". gün: 30 dakika kod yaz.";
}
liste.appendChild(li);
}
};
