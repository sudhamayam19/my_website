import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getHomeNav } from "@/components/AuthNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ShareButtons } from "@/components/ShareButtons";
import { getComicEpisode, getComicEpisodes } from "@/lib/comics";
import { SITE_NAME } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
): Promise<Metadata> {
  const { id } = await params;
  const ep = await getComicEpisode(id);
  if (!ep) return { title: `The Story | ${SITE_NAME}` };
  return {
    title: `Ep ${ep.episodeNumber}: ${ep.title} | The Story | ${SITE_NAME}`,
    description: ep.summary || `Episode ${ep.episodeNumber} of an illustrated series.`,
    openGraph: ep.coverImageUrl ? { images: [ep.coverImageUrl] } : undefined,
  };
}

export default async function StoryEpisodePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [navItems, ep, all] = await Promise.all([
    getHomeNav({ includeJourney: true, includeMedia: true }),
    getComicEpisode(id),
    getComicEpisodes(false),
  ]);

  if (!ep) notFound();

  const sorted = [...all].sort((a, b) => a.episodeNumber - b.episodeNumber);
  const idx = sorted.findIndex((e) => e.id === ep.id);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null;

  return (
    <div className="page-shell">
      <SiteHeader navItems={navItems} activeHref="/story" />

      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 space-y-6">
        <Link href="/story" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1f6973] hover:underline">
          ← All episodes
        </Link>

        <header className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c8842a]">
            Episode {ep.episodeNumber}
          </p>
          <h1 className="display-font mt-2 text-4xl font-bold text-[#1f2d39] sm:text-5xl">{ep.title}</h1>
          {ep.summary && <p className="mt-3 text-base leading-relaxed text-[#5f6f79]">{ep.summary}</p>}
        </header>

        {/* Panels — read top to bottom */}
        <div className="space-y-4">
          {ep.panels.map((panel, i) => (
            <figure key={i} className="overflow-hidden rounded-2xl border border-[#d8c8b0] bg-[#fffaf3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={panel.imageUrl}
                alt={panel.caption || `Panel ${i + 1}`}
                loading={i < 2 ? "eager" : "lazy"}
                className="w-full"
              />
              {panel.caption && (
                <figcaption className="border-t border-[#e8dece] px-5 py-3 text-sm leading-relaxed text-[#40515c]">
                  {panel.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>

        {/* Prev / next */}
        <nav className="flex items-center justify-between gap-3 border-t border-[#d8c8b0] pt-6">
          {prev ? (
            <Link href={`/story/${prev.id}`} className="min-w-0 flex-1 rounded-2xl border border-[#d8c8b0] bg-[#fffaf3] p-4 transition hover:shadow-md">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8fa3ad]">← Previous</p>
              <p className="truncate text-sm font-bold text-[#1f2d39]">{prev.title}</p>
            </Link>
          ) : <span className="flex-1" />}
          {next ? (
            <Link href={`/story/${next.id}`} className="min-w-0 flex-1 rounded-2xl border border-[#d8c8b0] bg-[#fffaf3] p-4 text-right transition hover:shadow-md">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8fa3ad]">Next →</p>
              <p className="truncate text-sm font-bold text-[#1f2d39]">{next.title}</p>
            </Link>
          ) : <span className="flex-1" />}
        </nav>

        <ShareButtons
          heading="Share this episode"
          shareText={`"${ep.title}" — an illustrated story by Sudha Devarakonda`}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
