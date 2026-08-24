import { mutationGeneric, queryGeneric } from "convex/server";
import { v } from "convex/values";

// Comic-strip series — each episode is a list of panels read top to bottom.

const panelValidator = v.object({
  imageUrl: v.string(),
  caption: v.optional(v.string()),
});

function shape(r: {
  _id: unknown;
  title: string;
  episodeNumber: number;
  summary?: string;
  coverImageUrl?: string;
  panels: { imageUrl: string; caption?: string }[];
  published: boolean;
  publishedAt: string;
}) {
  return {
    id: String(r._id),
    title: r.title,
    episodeNumber: r.episodeNumber,
    summary: r.summary ?? "",
    coverImageUrl: r.coverImageUrl ?? "",
    panels: r.panels.map((p) => ({ imageUrl: p.imageUrl, caption: p.caption ?? "" })),
    panelCount: r.panels.length,
    published: r.published,
    publishedAt: r.publishedAt,
  };
}

export const listEpisodes = queryGeneric({
  args: { includeDrafts: v.optional(v.boolean()) },
  handler: async (ctx, args) => {
    const rows = await ctx.db
      .query("comicEpisodes")
      .withIndex("by_episodeNumber")
      .order("desc")
      .collect();
    const visible = args.includeDrafts ? rows : rows.filter((r) => r.published);
    return visible.map(shape);
  },
});

export const getEpisode = queryGeneric({
  args: { id: v.id("comicEpisodes") },
  handler: async (ctx, args) => {
    const e = await ctx.db.get(args.id);
    if (!e || !e.published) return null;
    return shape(e);
  },
});

export const upsertEpisode = mutationGeneric({
  args: {
    id: v.optional(v.id("comicEpisodes")),
    title: v.string(),
    episodeNumber: v.number(),
    summary: v.optional(v.string()),
    coverImageUrl: v.optional(v.string()),
    panels: v.array(panelValidator),
    published: v.boolean(),
    publishedAt: v.string(),
  },
  handler: async (ctx, args) => {
    const title = args.title.trim();
    if (!title) throw new Error("Title is required.");
    if (args.panels.length === 0) throw new Error("Add at least one panel.");

    const now = new Date().toISOString();
    const data = {
      title,
      episodeNumber: args.episodeNumber,
      summary: (args.summary ?? "").trim() || undefined,
      coverImageUrl: (args.coverImageUrl ?? "").trim() || undefined,
      panels: args.panels.map((p) => ({
        imageUrl: p.imageUrl,
        caption: (p.caption ?? "").trim() || undefined,
      })),
      published: args.published,
      publishedAt: args.publishedAt,
      publishedAtTs: Date.parse(args.publishedAt + "T00:00:00Z") || Date.parse(now),
      updatedAt: now,
    };

    if (args.id) {
      await ctx.db.patch(args.id, data);
      return { id: String(args.id) };
    }
    const id = await ctx.db.insert("comicEpisodes", { ...data, createdAt: now });
    return { id: String(id) };
  },
});

export const deleteEpisode = mutationGeneric({
  args: { id: v.id("comicEpisodes") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return { ok: true };
  },
});
