import { ogrencileriGetir, ogrencileriKaydet } from "./depolama.js";
import { listeyiGoster, hataMesajiAyarla } from "./arayuz.js";

// Sayfadaki HTML elemanları
const ogrenciFormu = document.getElementById("ogrenciFormu");
const adGirisi = document.getElementById("adGirisi");
const soyadGirisi = document.getElementById("soyadGirisi");
const numaraGirisi = document.getElementById("numaraGirisi");
const sinifGirisi = document.getElementById("sinifGirisi");
const tabloGovdesi = document.getElementById("tabloGovdesi");
const hataMesaji = document.getElementById("hataMesaji");

let ogrenciler = ogrencileriGetir();

// Öğrenciyi numarasına göre siler ve listeyi günceller.
const ogrenciSil = (numara) => {
  ogrenciler = ogrenciler.filter((ogrenci) => ogrenci.numara !== numara);
  ogrencileriKaydet(ogrenciler);
  listeyiGoster(ogrenciler, tabloGovdesi, ogrenciSil);
};

// Form gönderildiğinde yeni öğrenci ekler.
const ogrenciEkle = (olay) => {
  olay.preventDefault();

  const ad = adGirisi.value.trim();
  const soyad = soyadGirisi.value.trim();
  const numara = numaraGirisi.value.trim();
  const sinif = sinifGirisi.value.trim();

  if (!ad || !soyad || !numara || !sinif) {
    hataMesajiAyarla(hataMesaji, "Lütfen tüm alanları doldurun.");
    return;
  }

  const numaraVarMi = ogrenciler.some((ogrenci) => ogrenci.numara === numara);
  if (numaraVarMi) {
    hataMesajiAyarla(hataMesaji, "Bu numaraya sahip bir öğrenci zaten kayıtlı.");
    return;
  }

  const yeniOgrenci = { ad, soyad, numara, sinif };
  ogrenciler.push(yeniOgrenci);

  ogrencileriKaydet(ogrenciler);
  listeyiGoster(ogrenciler, tabloGovdesi, ogrenciSil);
  hataMesajiAyarla(hataMesaji);
  ogrenciFormu.reset();
  adGirisi.focus();
};

ogrenciFormu.addEventListener("submit", ogrenciEkle);
listeyiGoster(ogrenciler, tabloGovdesi, ogrenciSil);
