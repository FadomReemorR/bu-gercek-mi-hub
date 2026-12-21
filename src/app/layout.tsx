import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gerçek mi? | Kontrol, Usta & Rehber",
  description: "Link/SMS/IBAN kontrolü, onaylı usta havuzu ve sade devlet rehberi."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body style={{ background: "#050507", color: "#f4f4f6", fontFamily: "system-ui, sans-serif", margin: 0 }}>
        <header style={{ display: "flex", gap: 16, padding: "14px 20px", borderBottom: "1px solid #1e1e26", flexWrap: "wrap" }}>
          <Link href="/" style={{ color: "#fff", fontWeight: 700, textDecoration: "none" }}>HUB</Link>
          <Link href="/kontrol" style={{ color: "#c4b5fd", textDecoration: "none" }}>Bu Gerçek mi?</Link>
          <Link href="/ustalar" style={{ color: "#93c5fd", textDecoration: "none" }}>Ustalar</Link>
          <Link href="/rehber" style={{ color: "#fde68a", textDecoration: "none" }}>Rehber</Link>
          <Link href="/hakkinda" style={{ color: "#a1a1aa", textDecoration: "none" }}>Uyarı & KVKK</Link>
        </header>
        <main style={{ maxWidth: 880, margin: "0 auto", padding: 20 }}>{children}</main>
      </body>
    </html>
  );
}
