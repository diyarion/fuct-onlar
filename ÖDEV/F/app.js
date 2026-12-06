const kargoHesapla = sepet => {
    let kargo = 0;
    if (sepet >= 1000) {
        kargo = 0;
    } else if (sepet >= 500) {
        kargo = 50;
    } else {
        kargo = 100;
    }
    return `Kargo Ücreti: ${kargo} TL | Toplam Tutar: ${sepet + kargo} TL`;
};

function calistir6() {
    const sepet = Number(document.getElementById("sepetTutari").value);
    document.getElementById("sonuc6").textContent = kargoHesapla(sepet);
}
