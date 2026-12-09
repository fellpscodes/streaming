import { Suspense } from "react";
import { connection } from "next/server";
import { SettingsClient } from "@/components/SettingsClient";
import { tmdbConfigured } from "@/lib/metadata/tmdb";

export const metadata = { title: "Configurações · Streaming" };

// Lê o .env.local a cada acesso, não no build.
async function Settings() {
  await connection();
  return <SettingsClient tmdbConfigured={tmdbConfigured()} />;
}

export default function ConfiguracoesPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="mb-8 text-4xl font-semibold tracking-[-0.03em]">Configurações</h1>
      <Suspense>
        <Settings />
      </Suspense>
    </div>
  );
}
