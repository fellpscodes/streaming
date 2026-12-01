import { eq } from "drizzle-orm";
import { db, titles } from "@/lib/db";
import { prefFromAudio } from "@/lib/media/audio-pref";
import { episodeFile } from "@/lib/media/episode";
import { probe } from "@/lib/media/ffprobe";

/** PUT { audio } — guarda o áudio escolhido neste episódio como preferência do título inteiro. */
export async function PUT(req: Request, ctx: RouteContext<"/api/audio-preference/[episodeId]">) {
  const ep = episodeFile(Number((await ctx.params).episodeId));
  if (!ep) return Response.json({ error: "Episódio não encontrado." }, { status: 404 });
  const { audio } = (await req.json().catch(() => ({}))) as { audio?: number };
  const track = (await probe(ep.filePath)).audio.find((a) => a.index === audio);
  if (!track) return Response.json({ error: "Faixa de áudio inexistente." }, { status: 400 });
  const pref = prefFromAudio(track);
  db.update(titles).set({ audioPref: pref }).where(eq(titles.id, ep.titleId)).run();
  return Response.json(pref);
}
