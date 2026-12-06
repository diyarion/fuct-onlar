const dolarHesapla = () => {
        let kur = 50;
        let para = Number(document.getElementById("tl").value);
        let sonuc = para / kur;

        document.getElementById("sonuc1").innerText = "Sonuç: " + sonuc + " Dolar";
    }
    