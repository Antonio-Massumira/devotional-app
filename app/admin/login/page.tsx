"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextField } from "@/components/ui/field";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const supabase = createClient();
      if (!supabase) {
        setErrorMessage("Supabase não configurado. Verifique as variáveis de ambiente.");
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMessage("Falha ao autenticar. Verifique a configuração do Supabase.");
    } finally {
      setLoading(false);
    }
  }

  const unauthorizedError = searchParams.get("error") === "unauthorized";

  return (
    <div className="w-full max-w-lg mx-auto">
      <Card className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-church-accent">Administração</p>
          <h2 className="text-2xl font-bold text-church-primary">Entrar</h2>
          <p className="mt-2 text-sm text-church-text">
            Acesso restrito aos administradores da igreja.
          </p>
        </div>

        {unauthorizedError && (
          <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
            Seu usuário não possui permissão de administrador.
          </p>
        )}

        {errorMessage && <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{errorMessage}</p>}

        <form className="space-y-3" onSubmit={handleSubmit}>
          <TextField
            label="E-mail"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <TextField
            label="Senha"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
