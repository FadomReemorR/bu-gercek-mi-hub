import { supabase } from "../../lib/supabase";

export const dynamic = "force-dynamic";

type GuideRow = {
  id: string;
  title: string;
  summary: string | null;
  category: string | null;
};

export default async function RehberPage() {
  let guides: GuideRow[] = [];

  if (supabase) {
    const { data } = await supabase
      .from("guides")
      .select("id, title, summary, category")
      .order("title", { ascending: true })
      .limit(50);

    if (data) {
      guides = data;
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 text-white">
      <h1 className="text-2xl font-bold">Sade Devlet Rehberi</h1>
      <p className="mt-1 text-sm text-zinc-400">
        Resmi işlemleri adım adım özetleyen rehberler.
      </p>

      <div className="mt-6 space-y-3">
        {guides.length === 0 ? (
          <p className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-400">
            Henüz rehber içeriği eklenmemiş.
          </p>
        ) : (
          guides.map((guide) => (
            <article
              key={guide.id}
              className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-4"
            >
              {guide.category && (
                <span className="text-xs text-violet-400">{guide.category}</span>
              )}
              <h2 className="mt-1 font-semibold">{guide.title}</h2>
              {guide.summary && (
                <p className="mt-1 text-sm text-zinc-300">{guide.summary}</p>
              )}
            </article>
          ))
        )}
      </div>
    </main>
  );
}
