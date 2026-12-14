import Link from "next/link";
import { elevenLabsVoice, youtubeChannel } from "@/lib/site-data";

export function CreatorHighlights() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2a6670]">Now</p>
        <h2 className="display-font mt-2 text-4xl font-bold text-[#1f2d39] sm:text-5xl">
          Watch &amp; listen
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* YouTube */}
          <article className="editorial-card overflow-hidden">
            <div className="aspect-video w-full bg-black">
              <iframe
                src={youtubeChannel.uploadsEmbed}
                title={`${youtubeChannel.name} — latest videos`}
                className="h-full w-full"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-[#c4302b]">YouTube</p>
                <h3 className="display-font mt-1 text-2xl font-bold text-[#1f2d39]">{youtubeChannel.name}</h3>
                <p className="mt-1 text-sm text-[#4f5f69]">{youtubeChannel.tagline}</p>
                <p className="mt-2 text-sm font-semibold text-[#2a6670]">
                  {youtubeChannel.subscribersLabel} subscribers
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <a
                  href={`${youtubeChannel.url}?sub_confirmation=1`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#c4302b] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#a52722]"
                >
                  Subscribe
                </a>
                <Link href="/watch" className="editorial-btn-secondary">
                  All videos
                </Link>
              </div>
            </div>
          </article>

          {/* ElevenLabs voice */}
          <article className="editorial-card flex flex-col justify-between p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#2a6670]">ElevenLabs Voice Library</p>
              <h3 className="display-font mt-1 text-2xl font-bold text-[#1f2d39]">Hear her voice</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4f5f69]">
                Sudha&apos;s professional voice clone is featured in the ElevenLabs Voice Library, where
                creators around the world use it for their own projects. {elevenLabsVoice.description}
              </p>
              <audio controls preload="none" src={elevenLabsVoice.previewUrl} className="mt-5 w-full">
                Your browser does not support audio playback.
              </audio>
            </div>
            <a
              href={elevenLabsVoice.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#1f2d39] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-black"
            >
              Use this voice on ElevenLabs →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
