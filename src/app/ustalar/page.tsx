import { supabase } from "../../../lib/supabase";

export const dynamic = "force-dynamic";

export default async function UstalarPage() {
  const { data } = supabase
    ? await supabase.from("artisans").select("id, full_name, city, district, category, price_min, price_max, rating_avg, is_verified").eq("is_active", true).limit(30)
    : { data: [] };

  return (
    <div>
      <h1>Onaylı Usta Havuzu</h1>
      {!data || data.length === 0 ? (
        <p style={{ color: "#a1a1aa" }}>Henüz aktif usta yok. Supabase Table Editor'dan `is_active = true` yapınca burada görünür.</p>
      ) : (
        data.map((a) => (
          <div key={a.id} style={{ padding: 14, border: "1px solid #27272a", borderRadius: 10, marginBottom: 10 }}>
            <strong>{a.full_name}</strong> {a.is_verified ? "✓ Onaylı" : ""} — {a.city}/{a.district} ({a.category})
            <div style={{ color: "#a1a1aa", fontSize: 14 }}>Fiyat: {a.price_min ?? "?"} - {a.price_max ?? "?"} TL | Puan: {a.rating_avg}</div>
          </div>
        ))
      )}
    </div>
  );
}
