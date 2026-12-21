import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1 style={{ fontSize: 30, marginBottom: 8 }}>Şüpheli mi? Emin ol.</h1>
      <p style={{ color: "#a1a1aa", marginBottom: 24 }}>
        Resmi kurum değiliz; ihbarlar ve yorumlar topluluk/moderasyon süzgecinden geçer.
      </p>
      <div style={{ display: "grid", gap: 14 }}>
        <Link href="/kontrol" style={{ padding: 18, borderRadius: 12, border: "1px solid #7c3aed", background: "#120c1d", color: "#fff", textDecoration: "none" }}>
          <strong>1. Bu Gerçek mi?</strong> — Link, SMS, telefon veya IBAN kontrol et ve ihbar bırak.
        </Link>
        <Link href="/ustalar" style={{ padding: 18, borderRadius: 12, border: "1px solid #2563eb", background: "#0b1324", color: "#fff", textDecoration: "none" }}>
          <strong>2. Onaylı Usta Havuzu</strong> — İlçe bazlı esnaf listesi ve başvuru.
        </Link>
        <Link href="/rehber" style={{ padding: 18, borderRadius: 12, border: "1px solid #d97706", background: "#1d1508", color: "#fff", textDecoration: "none" }}>
          <strong>3. Sade Devlet Rehberi</strong> — Adım adım, jargonsuz işlemler.
        </Link>
      </div>
    </div>
  );
}
