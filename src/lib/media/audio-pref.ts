import type { AudioPref } from "@/lib/db/schema";
import type { AudioStream } from "./ffprobe";

const norm = (s?: string | null) => (s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();

export const prefFromAudio = (a: AudioStream): AudioPref => ({ lang: a.lang, title: a.title });

/** Índice do áudio que combina com a preferência (mesmo idioma e nome → mesmo idioma), ou null para o padrão do arquivo. */
export function pickAudio(tracks: AudioStream[], pref: AudioPref | null | undefined): number | null {
  if (!pref || !pref.lang) return null;
  const sameLang = tracks.filter((t) => norm(t.lang) === norm(pref.lang));
  return (sameLang.find((t) => norm(t.title) === norm(pref.title)) ?? sameLang[0])?.index ?? null;
}
