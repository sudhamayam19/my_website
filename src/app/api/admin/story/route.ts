import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/api-auth";
import { deleteComicEpisode, getComicEpisodes, upsertComicEpisode } from "@/lib/comics";

export async function GET(req: Request) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ episodes: await getComicEpisodes(true) });
}

export async function POST(req: Request) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) return NextResponse.json({ error: "Title is required." }, { status: 400 });

    const rawPanels = Array.isArray(body.panels) ? body.panels : [];
    const panels = rawPanels
      .map((p) => p as { imageUrl?: unknown; caption?: unknown })
      .filter((p) => typeof p.imageUrl === "string" && p.imageUrl.trim())
      .map((p) => ({
        imageUrl: (p.imageUrl as string).trim(),
        caption: typeof p.caption === "string" ? p.caption.trim() || undefined : undefined,
      }));
    if (panels.length === 0) {
      return NextResponse.json({ error: "Add at least one panel image." }, { status: 400 });
    }

    // Whitelist — Convex rejects unknown args
    const result = await upsertComicEpisode({
      ...(typeof body.id === "string" && body.id ? { id: body.id } : {}),
      title,
      episodeNumber: Number(body.episodeNumber) || 1,
      summary: typeof body.summary === "string" ? body.summary.trim() || undefined : undefined,
      coverImageUrl:
        typeof body.coverImageUrl === "string" ? body.coverImageUrl.trim() || undefined : undefined,
      panels,
      published: body.published === true,
      publishedAt:
        typeof body.publishedAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.publishedAt)
          ? body.publishedAt
          : new Date().toISOString().slice(0, 10),
    });
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Save failed." },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const id = new URL(req.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id is required." }, { status: 400 });
    await deleteComicEpisode(id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Delete failed." },
      { status: 500 },
    );
  }
}
