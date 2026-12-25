// Öğrenci listesini Bootstrap tablosunda gösterir.
export const listeyiGoster = (ogrenciler, tabloGovdesi, silmeIslemi) => {
  tabloGovdesi.innerHTML = "";

  if (ogrenciler.length === 0) {
    const bosSatir = document.createElement("tr");
    const bosHucre = document.createElement("td");

    bosHucre.colSpan = 5;
    bosHucre.className = "text-center text-muted py-3";
    bosHucre.textContent = "Henüz kayıtlı öğrenci yok.";

    bosSatir.appendChild(bosHucre);
    tabloGovdesi.appendChild(bosSatir);
    return;
  }

  ogrenciler.forEach((ogrenci) => {
    const satir = document.createElement("tr");

    const alanlar = [ogrenci.ad, ogrenci.soyad, ogrenci.numara, ogrenci.sinif];
    alanlar.forEach((deger) => {
      const hucre = document.createElement("td");
      hucre.textContent = deger;
      satir.appendChild(hucre);
    });

    const islemHucresi = document.createElement("td");
    islemHucresi.className = "text-end";

    const silButonu = document.createElement("button");
    silButonu.type = "button";
    silButonu.className = "btn btn-danger btn-sm";
    silButonu.textContent = "Sil";
    silButonu.addEventListener("click", () => silmeIslemi(ogrenci.numara));

    islemHucresi.appendChild(silButonu);
    satir.appendChild(islemHucresi);
    tabloGovdesi.appendChild(satir);
  });
};

// Form altındaki hata mesajını gösterir veya gizler.
export const hataMesajiAyarla = (mesajAlani, metin = "") => {
  if (!metin) {
    mesajAlani.textContent = "";
    mesajAlani.classList.add("d-none");
    return;
  }

  mesajAlani.textContent = metin;
  mesajAlani.classList.remove("d-none");
};
