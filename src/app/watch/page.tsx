import type { Metadata } from "next";
import { getHomeNav } from "@/components/AuthNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME, youtubeChannel } from "@/lib/site-data";

export const metadata: Metadata = {
  title: `Watch — ${youtubeChannel.name} | ${SITE_NAME}`,
  description: `${youtubeChannel.name}: ${youtubeChannel.tagline}`,
};

export default async function WatchPage() {
  const navItems = await getHomeNav({ includeJourney: true, includeMedia: true });
  return (
    <div className="page-shell">
      <SiteHeader navItems={navItems} activeHref="/watch" />
      <main className="mx-auto max-w-5xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#c4302b]">YouTube</p>
          <h1 className="display-font mt-3 text-5xl font-bold text-[#1f2d39] sm:text-6xl">{youtubeChannel.name}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4f5f69]">{youtubeChannel.tagline}</p>
          <a
            href={`${youtubeChannel.url}?sub_confirmation=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full bg-[#c4302b] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#a52722]"
          >
            Subscribe · {youtubeChannel.subscribersLabel} subscribers
          </a>
        </div>
        <div className="editorial-card overflow-hidden">
          <div className="aspect-video w-full bg-black">
            <iframe
              src={youtubeChannel.uploadsEmbed}
              title={`${youtubeChannel.name} — all videos`}
              className="h-full w-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="p-4 text-center text-sm text-[#5f6f79]">
            Use the playlist icon in the player to browse every video, or{" "}
            <a href={youtubeChannel.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1d6fd8] underline">
              open the channel on YouTube
            </a>.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
