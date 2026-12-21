import { supabase } from "../../../lib/supabase";

export const dynamic = "force-dynamic";

export default async function RehberPage() {
  const { data } = supabase
    ? await supabase.from("guides").select("id, title, summary, category, last_checked_at").eq("is_published", true).limit(30)
    : { data: [] };

  return (
    <div>
      <h1>Sade Devlet Rehberi</h1>
      {!data || data.length === 0 ? (
        <p style={{ color: "#a1a1aa" }}>Henüz yayında rehber yok. Supabase `guides` tablosuna `is_published = true` kayıt ekleyince görünür.</p>
      ) : (
        data.map((g) => (
          <div key={g.id} style={{ padding: 14, border: "1px solid #27272a", borderRadius: 10, marginBottom: 10 }}>
            <strong>{g.title}</strong> <span style={{ color: "#a1a1aa" }}>({g.category})</span>
            <p style={{ margin: "6px 0" }}>{g.summary}</p>
            <small style={{ color: "#71717a" }}>Son kontrol: {g.last_checked_at}</small>
          </div>
        ))
      )}
    </div>
  );
}
