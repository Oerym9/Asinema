
if (typeof jQuery !== "undefined") {
$(document).ready(function () {
$("#detayBtn").click(function () {
$("#detay").slideToggle(function () {
$("#detayBtn").attr("aria-expanded", $(this).is(":visible"));
});
});
$("#vurguBtn").click(function () {
$("#detay").toggleClass("vurgu");
});
});
} else {
document.getElementById("detayBtn").textContent = "jQuery için internet gerekli";
}
