import type { Metadata } from "next";
import Link from "next/link";
import { getHomeNav } from "@/components/AuthNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getComicEpisodes } from "@/lib/comics";
import { SITE_NAME } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `The Story | ${SITE_NAME}`,
  description:
    "An illustrated series about a voice that travelled — radio studios, translated pages and a late-blooming podcast.",
};

export default async function StoryPage() {
  const navItems = await getHomeNav({ includeJourney: true, includeMedia: true });
  const episodes = await getComicEpisodes(false);

  return (
    <div className="page-shell">
      <SiteHeader navItems={navItems} activeHref="/story" />

      <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#2a6670]">Illustrated Series</p>
          <h1 className="display-font mt-3 text-5xl font-bold text-[#1f2d39] sm:text-6xl">The Story</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4f5f69]">
            Small, true moments from a life spent behind a microphone — drawn one panel at a time.
          </p>
        </div>

        {episodes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#d8c8b0] bg-[#fffaf3] px-6 py-20 text-center">
            <p className="text-5xl">🎨</p>
            <p className="display-font mt-4 text-xl font-bold text-[#1f2d39]">Episode one is being drawn</p>
            <p className="mt-1 text-sm text-[#60717b]">Check back soon.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {episodes.map((ep) => (
              <Link
                key={ep.id}
                href={`/story/${ep.id}`}
                className="group overflow-hidden rounded-3xl border border-[#d8c8b0] bg-[#fffaf3] transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#f3ede0] to-[#c86a3a]">
                  {(ep.coverImageUrl || ep.panels[0]?.imageUrl) && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={ep.coverImageUrl || ep.panels[0].imageUrl}
                      alt=""
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-[#1f3a40]/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                    Episode {ep.episodeNumber}
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="display-font text-xl font-bold text-[#1f2d39]">{ep.title}</h2>
                  {ep.summary && (
                    <p className="mt-1 line-clamp-2 text-sm text-[#5f6f79]">{ep.summary}</p>
                  )}
                  <p className="mt-3 text-xs font-semibold text-[#8fa3ad]">
                    {ep.panelCount} {ep.panelCount === 1 ? "panel" : "panels"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
