"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextAreaField, TextField } from "@/components/ui/field";
import { formatDate } from "@/lib/date";
import { createClient } from "@/lib/supabase/client";
import { Devotional, DevotionalInput } from "@/lib/types";

const initialForm: DevotionalInput = {
  title: "",
  verse: "",
  reflection: "",
  prayer: "",
  published: false,
};

type Feedback = {
  type: "success" | "error";
  message: string;
};

export function AdminDashboard({
  userEmail,
  initialDevotionals,
}: {
  userEmail?: string;
  initialDevotionals: Devotional[];
}) {
  const [devotionals, setDevotionals] = useState<Devotional[]>(initialDevotionals);
  const [formData, setFormData] = useState<DevotionalInput>(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  async function fetchDevotionals() {
    setLoading(true);

    if (!supabase) {
      setFeedback({
        type: "error",
        message: "Supabase não configurado. Verifique as variáveis de ambiente.",
      });
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("devotionals")
      .select("id, title, verse, reflection, prayer, published, published_at, created_at, updated_at")
      .order("created_at", { ascending: false });

    if (error) {
      setFeedback({ type: "error", message: `Erro ao carregar devocionais: ${error.message}` });
      setLoading(false);
      return;
    }

    setDevotionals((data as Devotional[]) ?? []);
    setLoading(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFeedback(null);

    if (!supabase) {
      setFeedback({
        type: "error",
        message: "Supabase não configurado. Verifique as variáveis de ambiente.",
      });
      setSaving(false);
      return;
    }

    const payload = {
      title: formData.title.trim(),
      verse: formData.verse.trim(),
      reflection: formData.reflection.trim(),
      prayer: formData.prayer.trim(),
      published: formData.published,
    };

    try {
      if (editingId) {
        const { error } = await supabase.from("devotionals").update(payload).eq("id", editingId);

        if (error) {
          throw error;
        }

        setFeedback({ type: "success", message: "Devocional atualizado com sucesso." });
      } else {
        const { error } = await supabase.from("devotionals").insert(payload);

        if (error) {
          throw error;
        }

        setFeedback({ type: "success", message: "Devocional criado com sucesso." });
      }

      setFormData(initialForm);
      setEditingId(null);
      await fetchDevotionals();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro inesperado ao salvar.";
      setFeedback({ type: "error", message });
    } finally {
      setSaving(false);
    }
  }

  function startEdit(devotional: Devotional) {
    setEditingId(devotional.id);
    setFormData({
      title: devotional.title,
      verse: devotional.verse,
      reflection: devotional.reflection,
      prayer: devotional.prayer,
      published: devotional.published,
    });
  }

  async function togglePublication(devotional: Devotional) {
    setFeedback(null);
    if (!supabase) {
      setFeedback({
        type: "error",
        message: "Supabase não configurado. Verifique as variáveis de ambiente.",
      });
      return;
    }

    const { error } = await supabase
      .from("devotionals")
      .update({ published: !devotional.published })
      .eq("id", devotional.id);

    if (error) {
      setFeedback({ type: "error", message: `Erro ao atualizar publicação: ${error.message}` });
      return;
    }

    setFeedback({
      type: "success",
      message: devotional.published ? "Devocional despublicado." : "Devocional publicado.",
    });
    await fetchDevotionals();
  }

  async function removeDevotional(id: string) {
    setFeedback(null);
    if (!supabase) {
      setFeedback({
        type: "error",
        message: "Supabase não configurado. Verifique as variáveis de ambiente.",
      });
      return;
    }

    const { error } = await supabase.from("devotionals").delete().eq("id", id);

    if (error) {
      setFeedback({ type: "error", message: `Erro ao excluir devocional: ${error.message}` });
      return;
    }

    if (editingId === id) {
      setEditingId(null);
      setFormData(initialForm);
    }

    setFeedback({ type: "success", message: "Devocional excluído com sucesso." });
    await fetchDevotionals();
  }

  async function handleSignOut() {
    if (!supabase) {
      router.push("/admin/login");
      router.refresh();
      return;
    }

    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="w-full space-y-6">
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-church-accent">Área administrativa</p>
            <h2 className="text-2xl font-bold text-church-primary">Gerenciar devocionais</h2>
            <p className="mt-1 text-xs text-church-text">Logado como {userEmail ?? "usuário autenticado"}</p>
          </div>
          <Button variant="outline" onClick={handleSignOut}>
            Sair
          </Button>
        </div>

        {feedback && (
          <p
            className={`rounded-md p-3 text-sm ${
              feedback.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
            }`}
          >
            {feedback.message}
          </p>
        )}

        <form className="space-y-3" onSubmit={handleSubmit}>
          <TextField
            label="Título"
            value={formData.title}
            onChange={(event) => setFormData((prev) => ({ ...prev, title: event.target.value }))}
            required
          />
          <TextAreaField
            label="Versículo"
            value={formData.verse}
            onChange={(event) => setFormData((prev) => ({ ...prev, verse: event.target.value }))}
            required
          />
          <TextAreaField
            label="Reflexão"
            value={formData.reflection}
            onChange={(event) => setFormData((prev) => ({ ...prev, reflection: event.target.value }))}
            required
          />
          <TextAreaField
            label="Oração"
            value={formData.prayer}
            onChange={(event) => setFormData((prev) => ({ ...prev, prayer: event.target.value }))}
            required
          />

          <label className="flex items-center gap-2 text-sm text-church-text">
            <input
              type="checkbox"
              checked={formData.published}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  published: event.target.checked,
                }))
              }
            />
            Publicar imediatamente
          </label>

          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Salvando..." : editingId ? "Salvar alterações" : "Criar devocional"}
            </Button>
            {editingId && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEditingId(null);
                  setFormData(initialForm);
                }}
              >
                Cancelar edição
              </Button>
            )}
          </div>
        </form>
      </Card>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-church-primary">Devocionais cadastrados</h3>

        {loading ? (
          <Card>
            <p className="text-sm text-church-text">Carregando devocionais...</p>
          </Card>
        ) : devotionals.length === 0 ? (
          <Card>
            <p className="text-sm text-church-text">Nenhum devocional cadastrado.</p>
          </Card>
        ) : (
          devotionals.map((devotional) => (
            <Card key={devotional.id} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-semibold text-church-primary">{devotional.title}</h4>
                  <p className="text-xs text-church-text">
                    {devotional.published ? "Publicado" : "Rascunho"} • Atualizado em {formatDate(devotional.updated_at)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="outline" onClick={() => startEdit(devotional)}>
                    Editar
                  </Button>
                  <Button type="button" variant="secondary" onClick={() => togglePublication(devotional)}>
                    {devotional.published ? "Despublicar" : "Publicar"}
                  </Button>
                  <Button type="button" variant="danger" onClick={() => removeDevotional(devotional.id)}>
                    Excluir
                  </Button>
                </div>
              </div>
              <p className="rounded-lg bg-church-muted p-3 text-sm italic text-church-text">{devotional.verse}</p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
