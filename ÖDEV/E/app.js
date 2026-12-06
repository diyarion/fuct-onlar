const faturaHesapla = (tuketim, fiyat) => {
    const toplam = tuketim * fiyat;
    const durum = tuketim > 250 ? "Yüksek elektrik tüketimi!" : "Elektrik tüketiminiz normal.";
    return `Toplam Fatura: ${toplam} TL - ${durum}`;
};

function calistir5() {
    const kwh = Number(document.getElementById("kwh").value);
    const birimFiyat = Number(document.getElementById("birimFiyat").value);
    document.getElementById("sonuc5").textContent = faturaHesapla(kwh, birimFiyat);
}
