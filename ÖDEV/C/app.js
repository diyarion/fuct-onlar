const hesaplaİndirim = fiyat =>
    fiyat*0.8;
function calistir() {
const p = Number(document.getElementById("price").value);
const sonuc = hesaplaİndirim(p)
document.getElementById("indirimliSonuc").textContent ="İndirimli Fiyat:" + sonuc ;
}