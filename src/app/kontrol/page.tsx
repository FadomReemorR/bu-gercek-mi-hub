"use client";
import { useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function KontrolPage() {
  const [kind, setKind] = useState<"url" | "sms" | "phone" | "iban">("url");
  const [input, setInput] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");

  const normalize = (v: string) => v.trim().toLowerCase().replace(/\s+/g, "");

  async function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    setMsg("Kontrol ediliyor...");
    const target = normalize(input);
    if (!target) return setMsg("Bir değer gir.");
    if (!supabase) return setMsg("Supabase ortam değişkenleri eksik.");

    const { data, error } = await supabase
      .from("reports")
      .select("risk_level, summary, report_count")
      .eq("kind", kind)
      .eq("target_normalized", target)
      .eq("status", "verified")
      .limit(1);

    if (error) return setMsg("Sorgu hatası: " + error.message);
    if (data && data.length > 0) {
      setMsg(`KAYIT VAR — Risk: ${data[0].risk_level} (${data[0].report_count} ihbar). ${data[0].summary || ""}`);
    } else {
      setMsg("Onaylı listede kayıt yok. Yine de resmi kanaldan doğrula.");
    }
  }

  async function handleReport() {
    const target = normalize(input);
    if (!target) return setMsg("Önce ihbar edilecek değeri gir.");
    if (!supabase) return setMsg("Supabase ortam değişkenleri eksik.");

    const { error } = await supabase.from("reports").insert({
      kind,
      target_normalized: target,
      summary: note.trim() || "Kullanıcı bildirimi",
      status: "pending",
      risk_level: "pending",
      report_count: 1
    });

    setMsg(error ? "İhbar hatası: " + error.message : "İhbarın incelemeye (pending) alındı.");
  }

  return (
    <div>
      <h1>Bu Gerçek mi?</h1>
      <form onSubmit={handleCheck} style={{ display: "grid", gap: 10 }}>
        <select value={kind} onChange={(e) => setKind(e.target.value as any)} style={{ padding: 10, borderRadius: 8 }}>
          <option value="url">Link / URL</option>
          <option value="sms">SMS Metni</option>
          <option value="phone">Telefon</option>
          <option value="iban">IBAN</option>
        </select>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Yapıştır..." style={{ padding: 12, borderRadius: 8 }} />
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="İhbar notu (opsiyonel)" style={{ padding: 12, borderRadius: 8 }} />
        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" style={{ padding: "10px 16px", borderRadius: 8, background: "#16a34a", color: "#fff", border: 0 }}>Kontrol Et</button>
          <button type="button" onClick={handleReport} style={{ padding: "10px 16px", borderRadius: 8, background: "#dc2626", color: "#fff", border: 0 }}>İhbar Et</button>
        </div>
      </form>
      {msg && <p style={{ marginTop: 16, padding: 14, borderRadius: 10, background: "#14141b" }}>{msg}</p>}
    </div>
  );
}
