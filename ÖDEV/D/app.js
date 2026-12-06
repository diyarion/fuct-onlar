const hesaplaYakit = km => {
    const litre = (km / 100) * 6;
    const maliyet = litre * 45;
    return `Yakıt İhtiyacı: ${litre} Litre | Toplam Maliyet: ${maliyet} TL`;
};

function calistir() {
    const gidilenKm = Number(document.getElementById("mesafe").value);
    const sonuc = hesaplaYakit(gidilenKm);
    document.getElementById("yakitSonuc").textContent = sonuc;
}
