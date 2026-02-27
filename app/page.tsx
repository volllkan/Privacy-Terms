// app/page.tsx
import Link from "next/link";

const APP_NAME = "Nearly"; // ← uygulama adın
const CONTACT_EMAIL = "volllkan.1@gmail.com"; // ← kendi mailinle değiştir

export default function HomePage() {
  return (
    <>
      <h1 className="h1">{APP_NAME} – Yasal Dokümanlar</h1>
      <p className="p">
        Bu sayfa {APP_NAME} uygulamasına ait Gizlilik Politikası ve Kullanım Şartlarını içerir.
      </p>

      <div className="row" style={{ marginTop: 14 }}>
        <Link className="badge" href="/privacy">🔒 Gizlilik Politikası</Link>
        <Link className="badge" href="/terms">📄 Kullanım Şartları</Link>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="p" style={{ margin: 0 }}>
          İletişim: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>

      <div className="footer">
        <div>© {new Date().getFullYear()} {APP_NAME}</div>
      </div>
    </>
  );
}