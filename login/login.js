let giris = document.getElementById("girisform");
let kayit = document.getElementById("kayitform");
let sifre = document.getElementById("girisSifre");
let kayitsifre = document.getElementById("kayitSifre");
let kayitsifre2 = document.getElementById("kayitSifre2");
let goster = document.getElementById("sifreGoster");
let kayitgoster = document.getElementById("goz");
let kayitgoster2 = document.getElementById("goz2");
let eposta = document.getElementById("girisAd");
let kayitmail = document.getElementById("kayitEposta");
let desen = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let hata = document.getElementById("epostaHata");


kayit.style.display = "none";

let parametre = new URLSearchParams(window.location.search);

if (parametre.get("panel") === "kayit") {
    giris.style.display = "none";
    kayit.style.display = "block";
}

document.getElementById("hesapAc").onclick = function () {
    giris.style.display = "none";
    kayit.style.display = "block";
}

document.getElementById("girisDon").onclick = function () {
    giris.style.display = "block";
    kayit.style.display = "none"
}

goster.onclick = function () {
    let gizli = sifre.type === "password";

    sifre.type = gizli ? "text" : "password";
    cizgi.style.display = gizli ? "block" : "none";
}
kayitgoster.onclick = function () {
    let gizli = kayitsifre.type === "password";

    kayitsifre.type = gizli ? "text" : "password";
    kayitgoster.querySelector(".cizgi").style.display = gizli ? "block" : "none";
}
kayitgoster2.onclick = function () {
    let gizli = kayitsifre2.type === "password";

    kayitsifre2.type = gizli ? "text" : "password";
    kayitgoster2.querySelector(".cizgi").style.display = gizli ? "block" : "none";
}

document.getElementById("girisBtn").onclick = function () {
    if (!desen.test(eposta.value)) {
        hata.textContent = "Geçerli bir e-posta girin.";
        return;
    }

    hata.textContent = ""; // doğruysa eski hatayı sil

    // buradan sonrası giriş işlemi
}
document.getElementById("kaydet").onclick = function () {
    if (!desen.test(kayitmail.value)) {
        kayitHata.textContent = "Geçerli bir e-posta girin.";
        return;
    }

    kayitHata.textContent = ""; // doğruysa eski hatayı sil

    // buradan sonrası kayıt işlemi
}