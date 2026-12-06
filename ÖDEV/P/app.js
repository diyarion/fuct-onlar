const bahsisBul = (h, o) => h * o / 100;
const toplamBul = (h, b) => h + b;
const kisiBasiBul = (t, k) => t / k;

function calistir() {
    const h = Number(document.getElementById("h").value), o = Number(document.getElementById("o").value), k = Number(document.getElementById("k").value);
    if (k <= 0) return document.getElementById("sonuc").textContent = "Kişi sayısı 0 veya negatif olamaz!";
    const b = bahsisBul(h, o), t = toplamBul(h, b);
    document.getElementById("sonuc").textContent = `Bahşiş: ${b} TL | Toplam: ${t} TL | Kişi başı: ${kisiBasiBul(t, k)} TL`;
}
