import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";

const api = anyApi;

export interface ComicPanel {
  imageUrl: string;
  caption: string;
}

export interface ComicEpisode {
  id: string;
  title: string;
  episodeNumber: number;
  summary: string;
  coverImageUrl: string;
  panels: ComicPanel[];
  panelCount: number;
  published: boolean;
  publishedAt: string;
}

export interface ComicEpisodeInput {
  id?: string;
  title: string;
  episodeNumber: number;
  summary?: string;
  coverImageUrl?: string;
  panels: { imageUrl: string; caption?: string }[];
  published: boolean;
  publishedAt: string;
}

function getClient(): ConvexHttpClient | null {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL ?? process.env.NEXT_CONVEX_PUBLIC_URL;
  return url ? new ConvexHttpClient(url) : null;
}

function requireClient(): ConvexHttpClient {
  const client = getClient();
  if (!client) throw new Error("Storage unavailable. Set NEXT_PUBLIC_CONVEX_URL and redeploy.");
  return client;
}

export async function getComicEpisodes(includeDrafts = false): Promise<ComicEpisode[]> {
  const client = getClient();
  if (!client) return [];
  try {
    return (await client.query(api.comics.listEpisodes, { includeDrafts })) as ComicEpisode[];
  } catch {
    return [];
  }
}

export async function getComicEpisode(id: string): Promise<ComicEpisode | null> {
  const client = getClient();
  if (!client) return null;
  try {
    return (await client.query(api.comics.getEpisode, { id })) as ComicEpisode | null;
  } catch {
    return null;
  }
}

export async function upsertComicEpisode(input: ComicEpisodeInput): Promise<{ id: string }> {
  return await requireClient().mutation(api.comics.upsertEpisode, input);
}

export async function deleteComicEpisode(id: string): Promise<void> {
  await requireClient().mutation(api.comics.deleteEpisode, { id });
}
