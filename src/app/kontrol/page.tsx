"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type ReportRow = {
  id: string;
  target_value: string;
  category: string;
  description: string | null;
  created_at: string;
};

export default function KontrolPage() {
  const [targetValue, setTargetValue] = useState("");
  const [category, setCategory] = useState("link");
  const [description, setDescription] = useState("");
  const [reports, setReports] = useState<ReportRow[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadReports() {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("reports")
      .select("id, target_value, category, description, created_at")
      .order("created_at", { ascending: false })
      .limit(20);

    if (!error && data) {
      setReports(data);
    }
  }

  useEffect(() => {
    loadReports();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);

    if (!supabase) {
      setStatus("Supabase ortam değişkenleri eksik.");
      return;
    }

    const cleaned = targetValue.trim();
    if (!cleaned) {
      setStatus("Kontrol edilecek link, numara veya metni gir.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.from("reports").insert({
      target_value: cleaned,
      category,
      description: description.trim() || null,
    });
    setLoading(false);

    if (error) {
      setStatus(`Kayıt hatası: ${error.message}`);
      return;
    }

    setTargetValue("");
    setDescription("");
    setStatus("İhbar kaydedildi.");
    await loadReports();
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 text-white">
      <h1 className="text-2xl font-bold">Bu Gerçek mi? — Kontrol</h1>
      <p className="mt-1 text-sm text-zinc-400">
        Şüpheli link, telefon veya mesajı sorgula ve ihbar kaydı bırak.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm"
        >
          <option value="link">Şüpheli Link</option>
          <option value="phone">Telefon / WhatsApp</option>
          <option value="sms">SMS / Kargo</option>
          <option value="other">Diğer</option>
        </select>

        <input
          type="text"
          value={targetValue}
          onChange={(e) => setTargetValue(e.target.value)}
          placeholder="Örn: https://... veya 05xx..."
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Kısa not (opsiyonel)"
          rows={3}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-violet-600 py-3 text-sm font-semibold hover:bg-violet-500 disabled:opacity-50"
        >
          {loading ? "Kaydediliyor..." : "İhbar Gönder"}
        </button>
      </form>

      {status && (
        <p className="mt-4 rounded-lg border border-zinc-700 bg-zinc-900 p-3 text-sm">
          {status}
        </p>
      )}

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-semibold">Son Kayıtlar</h2>
        {reports.length === 0 ? (
          <p className="text-sm text-zinc-400">Henüz kayıt yok.</p>
        ) : (
          reports.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-3"
            >
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{item.category}</span>
                <span>{new Date(item.created_at).toLocaleDateString("tr-TR")}</span>
              </div>
              <p className="mt-1 break-all font-medium">{item.target_value}</p>
              {item.description && (
                <p className="mt-1 text-sm text-zinc-300">{item.description}</p>
              )}
            </div>
          ))
        )}
      </section>
    </main>
  );
}
