import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/date";
import { AudioPlayer } from "@/components/audio-player";
import { ExportDevotionalImage } from "@/components/export-devotional-image";

export default async function HomePage() {
  const supabase = await createClient();

  if (!supabase) {
    return (
      <div className="w-full">
        <AudioPlayer />
        <Card>
          <h2 className="text-xl font-bold text-church-primary">Devocional do dia</h2>
          <p className="mt-3 text-sm text-red-700">
            Não foi possível carregar o devocional. Verifique a configuração do Supabase.
          </p>
        </Card>
      </div>
    );
  }

  const { data, error } = await supabase
    .from("devotionals")
    .select("id, title, verse, reflection, prayer, published_at, created_at")
    .eq("published", true)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return (
      <div className="w-full">
        <AudioPlayer />
        <Card>
          <h2 className="text-xl font-bold text-church-primary">Devocional do dia</h2>
          <p className="mt-3 text-sm text-red-700">
            Não foi possível carregar o devocional. Verifique a configuração do Supabase.
          </p>
        </Card>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="w-full">
        <AudioPlayer />
        <Card>
          <h2 className="text-xl font-bold text-church-primary">Devocional do dia</h2>
          <p className="mt-3 text-sm text-church-text">
            Ainda não há devocional publicado para hoje. Volte mais tarde.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full">
      <AudioPlayer />
      <Card className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-church-accent">Devocional do dia</p>
          <h2 className="mt-2 text-2xl font-bold text-church-primary">{data.title}</h2>
          <p className="mt-2 text-sm text-church-text">
            Publicado em {formatDate(data.published_at ?? data.created_at)}
          </p>
        </div>

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-church-primary">Versículo</h3>
          <p className="mt-2 rounded-lg bg-church-muted p-4 text-sm italic text-church-text">{data.verse}</p>
        </section>

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-church-primary">Reflexão</h3>
          <p className="mt-2 text-sm leading-7 text-church-text">{data.reflection}</p>
        </section>

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-church-primary">Oração</h3>
          <p className="mt-2 text-sm leading-7 text-church-text">{data.prayer}</p>
        </section>
      </Card>

      <ExportDevotionalImage
        devotional={{
        title: data.title,
        verse: data.verse,
        reflection: data.reflection,
        prayer: data.prayer,
        publishedAtText: `Publicado em ${formatDate(data.published_at ?? data.created_at)}`,
      }}
      />
    </div>
  );
}