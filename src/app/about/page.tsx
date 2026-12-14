import type { Metadata } from "next";
import Link from "next/link";
import { getHomeNav } from "@/components/AuthNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_NAME, elevenLabsVoice, podcastStats, youtubeChannel } from "@/lib/site-data";

export const metadata: Metadata = {
  title: `About | ${SITE_NAME}`,
  description:
    "Sudha Devarakonda — RJ, Telugu translator, podcaster, YouTube creator and professional voice artist.",
};

const work = [
  {
    tag: "Radio",
    title: "Behind the microphone",
    body:
      "Sudha's work began in radio as an RJ, building a daily connection with listeners through conversation, music and storytelling. That ear for how people listen shapes everything she makes today.",
    href: "/media",
    cta: "Press & appearances",
  },
  {
    tag: "Translation",
    title: "Kriya Yoga Darsanam, in Telugu",
    body:
      "She translated Swami Shankarananda Giri's spiritual classic Kriya Yoga Darsanam into Telugu, carrying its teaching into a language its new readers live in.",
    href: "/books",
    cta: "About the book",
  },
  {
    tag: "Podcast",
    title: podcastStats.name,
    body: `A Telugu podcast of stories, ideas and everyday questions, with ${podcastStats.playsLabel} plays and a growing community of listeners.`,
    href: "/podcasts",
    cta: "Listen",
  },
  {
    tag: "YouTube",
    title: youtubeChannel.name,
    body: `${youtubeChannel.tagline} ${youtubeChannel.subscribersLabel} subscribers and counting.`,
    href: "/watch",
    cta: "Watch",
  },
  {
    tag: "Voice",
    title: "A voice creators use worldwide",
    body: `Her professional voice clone is featured in the ElevenLabs Voice Library. ${elevenLabsVoice.description}`,
    href: elevenLabsVoice.url,
    cta: "Hear the voice",
    external: true,
  },
  {
    tag: "Community",
    title: "Conversations & changemakers",
    body:
      "Through Discussions she opens a topic for readers to respond to, and The Better Us spotlights a changemaker each week.",
    href: "/discussions",
    cta: "Join a discussion",
  },
];

export default async function AboutPage() {
  const navItems = await getHomeNav();

  return (
    <div className="page-shell">
      <SiteHeader navItems={navItems} activeHref="/about" />

      <main className="page-inner px-4 pb-10 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <section className="editorial-card flex flex-col items-center gap-8 p-8 sm:p-10 md:flex-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sudha.jpg"
              alt="Sudha Devarakonda"
              className="h-40 w-40 shrink-0 rounded-full object-cover shadow-lg ring-4 ring-[#d8c8b0]"
            />
            <div className="text-center md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2a6670]">About</p>
              <h1 className="display-font mt-3 text-5xl font-bold text-[#1f2d39] sm:text-6xl">
                Sudha Devarakonda
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#4f5f69] sm:text-lg">
                An RJ, translator, podcaster and voice artist, Sudha has spent her working life in
                spoken word, in Telugu above all. Her voice has moved from the radio studio to a
                translated spiritual classic, a podcast, a YouTube channel and a voice library used by
                creators around the world. This site brings all of it together in one place.
              </p>
            </div>
          </section>

          <section className="grid gap-5 sm:grid-cols-2">
            {work.map((w) => {
              const cls =
                "editorial-card group flex flex-col justify-between p-6 transition hover:-translate-y-0.5 hover:shadow-md";
              const inner = (
                <>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#c8842a]">{w.tag}</p>
                    <h2 className="display-font mt-2 text-2xl font-bold text-[#1f2d39]">{w.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4f5f69]">{w.body}</p>
                  </div>
                  <span className="mt-5 text-sm font-semibold text-[#2a6670] transition-all group-hover:translate-x-1">
                    {w.cta} →
                  </span>
                </>
              );
              return w.external ? (
                <a key={w.tag} href={w.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <Link key={w.tag} href={w.href} className={cls}>
                  {inner}
                </Link>
              );
            })}
          </section>

          <section className="editorial-card p-6 text-center">
            <p className="text-sm text-[#4f5f69]">
              For collaborations, voice work or interviews,{" "}
              <Link href="/contact" className="font-semibold text-[#1d6fd8] underline underline-offset-2">
                get in touch
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
