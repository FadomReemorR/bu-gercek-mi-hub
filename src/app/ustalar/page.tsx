import { supabase } from "../../lib/supabase";

export const dynamic = "force-dynamic";

type ArtisanRow = {
  id: string;
  name: string;
  trade: string | null;
  city: string | null;
  verified: boolean | null;
};

export default async function UstalarPage() {
  let artisans: ArtisanRow[] = [];

  if (supabase) {
    const { data } = await supabase
      .from("artisans")
      .select("id, name, trade, city, verified")
      .order("name", { ascending: true })
      .limit(50);

    if (data) {
      artisans = data;
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 text-white">
      <h1 className="text-2xl font-bold">Onaylı Ustalar</h1>
      <p className="mt-1 text-sm text-zinc-400">
        Bölgesel usta listesi ve doğrulama durumu.
      </p>

      <div className="mt-6 space-y-3">
        {artisans.length === 0 ? (
          <p className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-400">
            Henüz usta kaydı bulunmuyor.
          </p>
        ) : (
          artisans.map((artisan) => (
            <div
              key={artisan.id}
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">{artisan.name}</h2>
                <span className="text-xs text-emerald-400">
                  {artisan.verified ? "Onaylı" : "İncelemede"}
                </span>
              </div>
              <p className="mt-1 text-sm text-zinc-400">
                {[artisan.trade, artisan.city].filter(Boolean).join(" • ") || "Yerel Usta"}
              </p>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
