"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock } from "lucide-react";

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
     <div className="min-h-[8vh] w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-0">
  <Card className="w-full max-w-md space-y-2 rounded-2xl border border-church-primary/10 shadow-lg">
        {/* Logo / Foto centralizada */}
        <div className="flex justify-center">
          <Image
            src="/images/IEADLOGIN.png"
            alt="Assembleia de Deus Ministério Laulane"
            width={360}
            height={250}
            className="h-auto w-full max-w-[320px] object-contain"
            priority
          />
        </div>

        {/* Título */}
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-church-accent">
            Administração
          </p>

          <p className="mt-2 text-sm text-church-text">
            Acesso restrito aos administradores da igreja.
          </p>
        </div>

        {unauthorizedError && (
          <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
            Seu usuário não possui permissão de administrador.
          </p>
        )}

        {errorMessage && (
          <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
            {errorMessage}
          </p>
        )}

        <form className="space-y-3" onSubmit={handleSubmit}>
          {/* E-mail com ícone */}
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-church-primary/60" />
            <TextField
              label="E-mail"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="pl-9"
            />
          </div>

          {/* Senha com ícone */}
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-church-primary/60" />
            <TextField
              label="Senha"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="pl-9"
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </Button>
        </form>
      </Card>
    </div>
  );
}