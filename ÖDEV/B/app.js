const hesaplaKdv = fiyat => fiyat*1.2 ;

function calistir() {
    const p = Number(document.getElementById("price").value);
    const sonuc = hesaplaKdv(p);
    document.getElementById("kdvliSonuc").textContent = 
        "KDV dahil fiyat: " + sonuc;
}
