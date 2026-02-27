// app/privacy/page.tsx
import Link from "next/link";

const APP_NAME = "Nearly"; // ← değiştir
const CONTACT_EMAIL = "volllkan.1@gmail.com"; // ← değiştir
const EFFECTIVE_DATE = "27 Şubat 2026"; // ← istersen otomatik yaparız

export default function PrivacyPage() {
  return (
    <>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 className="h1">Gizlilik Politikası</h1>
          <div className="small">{APP_NAME} • Yürürlük tarihi: {EFFECTIVE_DATE}</div>
        </div>
        <Link className="badge" href="/">← Ana sayfa</Link>
      </div>

      <hr />

      <p className="p">
        Bu Gizlilik Politikası, {APP_NAME} uygulamasını kullanırken hangi verileri topladığımızı, bu verileri neden
        işlediğimizi ve haklarınızı açıklar.
      </p>

      <h2 className="h2">1) Topladığımız Veriler</h2>
      <p className="p">
        Uygulamanın özelliklerini sunmak için aşağıdaki verileri işleyebiliriz:
      </p>
      <ul className="p">
        <li><b>Hesap bilgileri:</b> e-posta, kullanıcı kimliği (Google/Apple ile giriş kullanıyorsanız).</li>
        <li><b>Konum bilgisi (isteğe bağlı):</b> “Yakındakiler” gibi özellikler için cihaz konumu.</li>
        <li><b>Kullanım verileri:</b> ziyaretler, favoriler, notlar ve benzeri uygulama içi kayıtlar.</li>
        <li><b>Teknik veriler:</b> hata kayıtları / çökme raporları (varsa) ve performans ölçümleri.</li>
      </ul>

      <h2 className="h2">2) Verileri Neden Topluyoruz?</h2>
      <ul className="p">
        <li>Yakınınızdaki mekânları göstermek ve arama deneyimini sağlamak</li>
        <li>Ziyaret geçmişi, favoriler, notlar ve istatistikleri oluşturmak</li>
        <li>Senkronizasyon, güvenlik ve hesap yönetimi</li>
        <li>Performansı izlemek ve hataları düzeltmek</li>
      </ul>

      <h2 className="h2">3) Verileri Kimlerle Paylaşıyoruz?</h2>
      <p className="p">
        Hizmeti sunmak için bazı veriler üçüncü taraf hizmet sağlayıcılarıyla paylaşılabilir:
      </p>
      <ul className="p">
        <li><b>Altyapı / veritabanı:</b> (örn. Supabase) kullanıcı verilerinin saklanması ve senkronizasyon</li>
        <li><b>Harita servisleri:</b> (örn. Google Maps) konum tabanlı arama ve harita özellikleri</li>
        <li><b>Kimlik sağlayıcıları:</b> (örn. Google/Apple) giriş işlemleri</li>
        <li><b>Hata/analitik:</b> (varsa) crash ve performans izleme</li>
      </ul>

      <h2 className="h2">4) Verilerin Saklanması ve Güvenlik</h2>
      <p className="p">
        Veriler güvenli sunucularda saklanır ve makul güvenlik önlemleri uygulanır. İnternet üzerinden iletimde %100
        güvenlik garanti edilemez.
      </p>

      <h2 className="h2">5) Veri Saklama Süresi</h2>
      <p className="p">
        Veriler, hesabınız aktif olduğu sürece veya hizmeti sağlamak için gerekli olduğu müddetçe saklanır. Hesap silme
        talebiniz halinde veriler makul süre içinde silinir veya anonim hale getirilir.
      </p>

      <h2 className="h2">6) Haklarınız</h2>
      <p className="p">
        Verilerinize erişim, düzeltme ve silme talepleriniz için bizimle iletişime geçebilirsiniz:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>

      <h2 className="h2">7) Çocukların Gizliliği</h2>
      <p className="p">{APP_NAME}, 13 yaş altındaki kullanıcılara yönelik değildir.</p>

      <h2 className="h2">8) Değişiklikler</h2>
      <p className="p">
        Bu politika zaman zaman güncellenebilir. Güncel sürüm her zaman bu sayfada yayınlanır.
      </p>

      <div className="footer">
        <div>İletişim: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
      </div>
    </>
  );
}