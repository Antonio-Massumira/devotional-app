import { redirect } from "next/navigation";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { Devotional } from "@/lib/types";
import { AdminDashboard } from "./admin-dashboard";

export default async function AdminPage() {
  const supabase = await createClient();

  if (!supabase) {
    return (
      <div className="w-full">
        <Card>
          <p className="text-sm text-red-700">
            Não foi possível carregar a área administrativa. Verifique as variáveis de ambiente.
          </p>
        </Card>
      </div>
    );
  }

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError || !session) {
    redirect("/admin/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", session.user.id)
    .maybeSingle();

  if (profileError || !profile?.is_admin) {
    redirect("/admin/login?error=unauthorized");
  }

  const { data: devotionals, error: devotionalsError } = await supabase
    .from("devotionals")
    .select("id, title, verse, reflection, prayer, published, published_at, created_at, updated_at")
    .order("created_at", { ascending: false });

  if (devotionalsError) {
    return (
      <div className="w-full">
        <Card>
          <p className="text-sm text-red-700">Não foi possível carregar os devocionais para administração.</p>
        </Card>
      </div>
    );
  }

  return (
    <AdminDashboard
      userEmail={session.user.email}
      initialDevotionals={(devotionals ?? []) as Devotional[]}
    />
  );
}
