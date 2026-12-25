const DEPOLAMA_ANAHTARI = "ogrenciler";

// Kayıtlı öğrencileri localStorage'dan getirir.
export const ogrencileriGetir = () => {
  const kayitliVeri = localStorage.getItem(DEPOLAMA_ANAHTARI);
  return kayitliVeri ? JSON.parse(kayitliVeri) : [];
};

// Öğrenci listesini localStorage'a kaydeder.
export const ogrencileriKaydet = (ogrenciler) => {
  localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(ogrenciler));
};
