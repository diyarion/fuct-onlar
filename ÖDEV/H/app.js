const taksiUcretiHesapla = km => Math.max(120, 40 + km * 25);

function calistir() {
    const km = Number(document.getElementById("km").value);
    document.getElementById("sonuc").textContent = `Gidilen mesafe: ${km} km | Hesaplanan ücret: ${taksiUcretiHesapla(km)} TL`;
}
