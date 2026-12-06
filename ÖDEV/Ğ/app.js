const kalan = (p, k) => p - k;
const durum = y => y < 80 ? "İnternet kullanımınız normal." : y < 100 ? "Paketiniz bitmek üzere." : "İnternet paketiniz tükendi.";

function calistir() {
    const p = Number(document.getElementById("p").value), k = Number(document.getElementById("k").value);
    document.getElementById("sonuc").textContent = `Kalan: ${kalan(p, k)} GB - ${durum((k / p) * 100)}`;
}
