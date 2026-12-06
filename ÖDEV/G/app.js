const otoparkUcretiHesapla = saat => {
    if (saat <= 2) {
        return 50;
    } else if (saat <= 5) {
        return 100;
    } else if (saat <= 10) {
        return 150;
    } else {
        return 200;
    }
}

function calistir() {
    const kalinanSaat = Number(document.getElementById("saat").value);
    const ucret = otoparkUcretiHesapla(kalinanSaat);
    document.getElementById("sonuc").textContent = "Ödenecek Tutar: " + ucret + " TL";
}
