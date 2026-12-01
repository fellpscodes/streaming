import { eq } from "drizzle-orm";
import { db, titles } from "@/lib/db";
import { pickAudio } from "@/lib/media/audio-pref";
import { episodeFile } from "@/lib/media/episode";
import { probe } from "@/lib/media/ffprobe";
import type { Mode } from "@/lib/media/plan";
import { prepare } from "@/lib/media/prepare";

/** Prepara o vídeo (remux sem perda quando preciso) e informa o andamento. O cliente repete até "ready". */
export async function POST(req: Request, ctx: RouteContext<"/api/play/[episodeId]">) {
  const ep = episodeFile(Number((await ctx.params).episodeId));
  if (!ep) return Response.json({ error: "Episódio não encontrado." }, { status: 404 });
  const body = (await req.json().catch(() => ({}))) as { audio?: number | null; mode?: Mode };
  const mode: Mode = body.mode === "compat" ? "compat" : "auto";

  const p = await probe(ep.filePath);
  // Sem áudio pedido: usa o que foi escolhido antes neste título (se o episódio tiver), senão o padrão do arquivo.
  let audioIndex = body.audio ?? null;
  if (audioIndex == null) {
    const pref = db.select({ p: titles.audioPref }).from(titles).where(eq(titles.id, ep.titleId)).get()?.p;
    audioIndex = pickAudio(p.audio, pref);
  }

  const state = await prepare(ep.id, ep.filePath, { audioIndex, mode });
  if (state.state === "error") return Response.json(state, { status: 500 });

  return Response.json({
    ...state,
    duration: p.duration,
    audioTracks: p.audio.map((a) => ({ index: a.index, label: [a.lang, a.title, a.codec.toUpperCase()].filter(Boolean).join(" · "), isDefault: a.isDefault })),
    audioIndex: state.plan.audioIndex,
    streamUrl: `/api/stream/${ep.id}?audio=${state.plan.audioIndex ?? ""}&mode=${mode}`,
  });
}
