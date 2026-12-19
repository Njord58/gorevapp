// Tarih ve yönlendirme için küçük yardımcılar.

const iki = (n) => String(n).padStart(2, "0");

// Tarihi "2026-12-19" biçiminde yazar. (toISOString UTC kullanır, gece yarısına yakın
// saatlerde bir gün kayabilir; bu yüzden yerel saati kendimiz biçimlendiriyoruz.)
export const tarihYaz = (d) => `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;

export const bugun = () => tarihYaz(new Date());

// Görev detayına git: parametreler URL'e yazıldığı için hepsi METİN olarak gider.
export const detayAc = (router, gorev) => {
  router.push({
    pathname: "/gorev/[id]",
    params: {
      id: gorev.id,
      baslik: gorev.baslik,
      tamamlandi: gorev.tamamlandi ? "evet" : "hayir",
      tarih: gorev.tarih,
    },
  });
};
