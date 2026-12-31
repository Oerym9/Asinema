// Tema Değiştirme (Karanlık <-> Açık)
const themes = ["dark", "acik-tema"];

function applyTheme(themeName) {
document.body.classList.remove("acik-tema");
if (themeName === "acik-tema") {
document.body.classList.add("acik-tema");
}
localStorage.setItem("siteTheme", themeName);
}

document.addEventListener("DOMContentLoaded", () => {
let savedTheme = localStorage.getItem("siteTheme") || "dark";
if (!themes.includes(savedTheme)) {
savedTheme = "dark";
}
applyTheme(savedTheme);

const temaBtn = document.getElementById("temaBtn");
if (temaBtn) {
temaBtn.addEventListener("click", () => {
const current = localStorage.getItem("siteTheme") || "dark";
const nextIndex = (themes.indexOf(current) + 1) % themes.length;
applyTheme(themes[nextIndex]);
});
}
});
