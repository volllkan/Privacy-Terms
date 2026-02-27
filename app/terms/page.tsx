// app/terms/page.tsx
import Link from "next/link";

const APP_NAME = "Nearly"; // ← değiştir
const CONTACT_EMAIL = "volllkan.1@gmail.com"; // ← değiştir
const EFFECTIVE_DATE = "27 Şubat 2026";

export default function TermsPage() {
  return (
    <>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="h1">Kullanım Şartları</h1>
          <div className="small">{APP_NAME} • Yürürlük tarihi: {EFFECTIVE_DATE}</div>
        </div>
        <Link className="badge" href="/">← Ana sayfa</Link>
      </div>

      <hr />

      <p className="p">
        Bu Kullanım Şartları, {APP_NAME} uygulamasını kullanmanız sırasında geçerli kuralları açıklar. Uygulamayı
        kullanarak bu şartları kabul etmiş olursunuz.
      </p>

      <h2 className="h2">1) Hizmet Tanımı</h2>
      <p className="p">
        {APP_NAME}, mekân keşfi, ziyaret kaydı, favoriler, notlar ve kişisel istatistikler gibi özellikler sunar.
      </p>

      <h2 className="h2">2) Hesap ve Sorumluluk</h2>
      <ul className="p">
        <li>Hesabınızla yapılan işlemlerden siz sorumlusunuz.</li>
        <li>Yanıltıcı, zararlı veya hukuka aykırı kullanım yasaktır.</li>
      </ul>

      <h2 className="h2">3) İçerik ve Doğruluk</h2>
      <p className="p">
        Mekân bilgileri üçüncü taraf kaynaklardan gelebilir ve zamanla değişebilir. Bilgilerin doğruluğu garanti edilmez.
      </p>

      <h2 className="h2">4) Yasaklı Kullanım</h2>
      <ul className="p">
        <li>Sisteme zarar vermek, aşırı otomasyonla istek atmak, güvenliği aşmaya çalışmak</li>
        <li>Uygulamayı tersine mühendislik yapmak veya yetkisiz erişim denemeleri</li>
      </ul>

      <h2 className="h2">5) Sorumluluğun Sınırlandırılması</h2>
      <p className="p">
        Uygulama “olduğu gibi” sunulur. Dolaylı zararlardan sorumluluk kabul edilmez.
      </p>

      <h2 className="h2">6) Fesih</h2>
      <p className="p">
        Bu şartlara aykırı kullanım durumunda hesabınız askıya alınabilir veya kapatılabilir.
      </p>

      <h2 className="h2">7) Değişiklikler</h2>
      <p className="p">
        Şartlar zaman zaman güncellenebilir. Güncel metin bu sayfada yayınlanır.
      </p>

      <h2 className="h2">8) İletişim</h2>
      <p className="p">
        Sorular için: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>

      <div className="footer">
        <div>İletişim: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
      </div>
    </>
  );
}