import type { Metadata } from "next";
import { ReactNode } from "react";
import { Header } from "@/components/ui/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devocional Diário | IEAD Ministério Laulane",
  description:
    "Aplicação de devocional diário da Igreja Evangélica Assembleia de Deus Ministério Laulane.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen">
        <Header />
        <main className="mx-auto flex w-full max-w-5xl flex-1 px-4 py-6 sm:py-10">{children}</main>
      </body>
    </html>
  );
}
