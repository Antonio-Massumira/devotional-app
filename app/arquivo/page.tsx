import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/date";
import { Devotional } from "@/lib/types";

export default async function ArchivePage() {
  const supabase = await createClient();

  if (!supabase) {
    return (
      <div className="w-full">
        <Card>
          <p className="text-sm text-red-700">Não foi possível carregar o arquivo de devocionais.</p>
        </Card>
      </div>
    );
  }

  const { data, error } = await supabase
    .from("devotionals")
    .select("id, title, verse, reflection, prayer, published_at, created_at, published, updated_at")
    .eq("published", true)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="w-full">
        <Card>
          <p className="text-sm text-red-700">Não foi possível carregar o arquivo de devocionais.</p>
        </Card>
      </div>
    );
  }

  const devotionals = (data ?? []) as Devotional[];

  return (
    <div className="w-full space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-church-accent">Arquivo</p>
        <h2 className="text-2xl font-bold text-church-primary">Devocionais anteriores</h2>
      </div>

      {devotionals.length === 0 ? (
        <Card>
          <p className="text-sm text-church-text">Nenhum devocional publicado ainda.</p>
        </Card>
      ) : (
        devotionals.map((devotional) => (
          <Card key={devotional.id} className="space-y-3">
            <h3 className="text-lg font-semibold text-church-primary">{devotional.title}</h3>
            <p className="text-xs text-church-text">Publicado em {formatDate(devotional.published_at ?? devotional.created_at)}</p>
            <p className="rounded-lg bg-church-muted p-3 text-sm italic text-church-text">{devotional.verse}</p>
            <p className="text-sm leading-7 text-church-text">{devotional.reflection}</p>
            <p className="text-sm leading-7 text-church-text">{devotional.prayer}</p>
          </Card>
        ))
      )}
    </div>
  );
}
