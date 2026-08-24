import Link from "next/link";
import { AdminSessionControls } from "@/components/admin/AdminSessionControls";
import { CommentActionButtons } from "@/components/admin/CommentActionButtons";
import { DailyDoseEditor } from "@/components/admin/DailyDoseEditor";
import { DeleteCommentButton } from "@/components/admin/DeleteCommentButton";
import { DeletePodcastButton } from "@/components/admin/DeletePodcastButton";
import { DeletePostButton } from "@/components/admin/DeletePostButton";
import { ReplyCommentButton } from "@/components/admin/ReplyCommentButton";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { requireAdmin } from "@/lib/admin-access";
import {
  getAdminStats,
  getBlogPosts,
  getDailyDose,
  getPodcastEpisodes,
  getTopPostsByViews,
} from "@/lib/content-store";
import { getRecentComments } from "@/lib/mobile-admin-data";
import { formatDisplayDate } from "@/lib/site-data";

const adminNav = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Podcasts", href: "/podcasts" },
  { label: "Admin", href: "/admin" },
];

export default async function AdminDashboardPage() {
  await requireAdmin("/admin");
  const stats = await getAdminStats();
  const [posts, episodes, comments, topPosts, dailyDose] = await Promise.all([
    getBlogPosts(true),
    getPodcastEpisodes(true),
    getRecentComments(12),
    getTopPostsByViews(5),
    getDailyDose(),
  ]);

  return (
    <div className="page-shell">
      <SiteHeader navItems={adminNav} activeHref="/admin" cta={{ label: "New Post", href: "/admin/posts/new" }} />

      <main className="page-inner px-4 pb-10 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <section className="editorial-card p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2a6670]">
                  Control Room
                </p>
                <h1 className="display-font mt-2 text-5xl font-extrabold text-[#1f2d39] sm:text-6xl">
                  Admin Dashboard
                </h1>
                <p className="mt-3 max-w-2xl text-[#4f5f69]">
                  Manage published and draft posts with persistent Convex storage.
                </p>
              </div>
              <AdminSessionControls />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="rounded-2xl border border-[#d3c1a8] bg-[#fcf5ea] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5f6f79]">
                  Total Posts
                </p>
                <p className="display-font mt-2 text-4xl font-bold text-[#1f2d39]">{stats.totalPosts}</p>
              </div>
              <div className="rounded-2xl border border-[#d3c1a8] bg-[#fcf5ea] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5f6f79]">
                  Published
                </p>
                <p className="display-font mt-2 text-4xl font-bold text-[#1f2d39]">{stats.publishedPosts}</p>
              </div>
              <div className="rounded-2xl border border-[#d3c1a8] bg-[#fcf5ea] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5f6f79]">
                  Comments
                </p>
                <p className="display-font mt-2 text-4xl font-bold text-[#1f2d39]">{stats.totalComments}</p>
              </div>
              <div className="rounded-2xl border border-[#d3c1a8] bg-[#fcf5ea] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5f6f79]">
                  Categories
                </p>
                <p className="display-font mt-2 text-4xl font-bold text-[#1f2d39]">{stats.categories}</p>
              </div>
              <div className="rounded-2xl border border-[#c1d9d8] bg-[#edf7f6] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2a6670]">
                  Total Views
                </p>
                <p className="display-font mt-2 text-4xl font-bold text-[#1f2d39]">
                  {stats.totalViews.toLocaleString()}
                </p>
              </div>
            </div>
          </section>

          {topPosts.length > 0 && (
            <section className="editorial-card mt-8 p-6 sm:p-8">
              <h2 className="display-font mb-5 text-4xl font-bold text-[#1f2d39]">Top Posts by Views</h2>
              <div className="space-y-3">
                {topPosts.map((post, index) => (
                  <div key={post.id} className="flex items-center gap-4 rounded-xl border border-[#d7c6ae] bg-[#fdf8ef] px-4 py-3">
                    <span className="display-font w-6 text-center text-lg font-bold text-[#b89572]">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <Link href={`/blog/${post.id}`} className="font-medium text-[#1e2f3b] hover:text-[#2a6670]">
                        {post.title}
                      </Link>
                      <p className="text-xs text-[#5f6f79]">{post.category}</p>
                    </div>
                    <span className="text-sm font-semibold text-[#2a6670]">
                      {post.views.toLocaleString()} views
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Quick links */}
          <section className="editorial-card mt-8 p-6 sm:p-8">
            <h2 className="display-font mb-5 text-2xl font-bold text-[#1f2d39]">Quick Links</h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/admin/tillu" className="rounded-full border border-[#d3c1a8] bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973] transition">🤖 Tillu Chat</Link>
              <Link href="/admin/tillu-corner" className="rounded-full border border-[#d3c1a8] bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973] transition">📁 Tillu Corner</Link>
              <Link href="/admin/story" className="rounded-full border border-[#d3c1a8] bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973] transition">🎨 The Story</Link>
              <Link href="/admin/discussions" className="rounded-full border border-[#d3c1a8] bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973] transition">💬 Discussions</Link>
              <Link href="/admin/changemakers" className="rounded-full border border-[#d3c1a8] bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973] transition">✨ The Better Us</Link>
              <Link href="/admin/media" className="rounded-full border border-[#d3c1a8] bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973] transition">🎙️ Media & Press</Link>
              <Link href="/admin/podcasts/new" className="rounded-full border border-[#d3c1a8] bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973] transition">🎧 New Episode</Link>
              <Link href="/admin/posts/new" className="rounded-full border border-[#d3c1a8] bg-[#fffaf2] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973] transition">✏️ New Post</Link>
            </div>
          </section>

          <section className="editorial-card mt-8 p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="display-font text-4xl font-bold text-[#1f2d39]">Posts</h2>
              <Link href="/admin/posts/new" className="editorial-btn-primary">
                Create Post
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#d8c8b0] text-[#61727d]">
                    <th className="pb-3 font-semibold">Title</th>
                    <th className="pb-3 font-semibold">Category</th>
                    <th className="pb-3 font-semibold">Date</th>
                    <th className="pb-3 font-semibold">Views</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.id} className="border-b border-[#eadfcd]">
                      <td className="py-4 font-medium text-[#1e2f3b]">{post.title}</td>
                      <td className="py-4 text-[#4e5f69]">{post.category}</td>
                      <td className="py-4 text-[#4e5f69]">{formatDisplayDate(post.publishedAt)}</td>
                      <td className="py-4 text-[#4e5f69]">{(post.views ?? 0).toLocaleString()}</td>
                      <td className="py-4">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${
                            post.status === "published"
                              ? "bg-[#dceee7] text-[#1f6667]"
                              : "bg-[#f2e6cf] text-[#8d6330]"
                          }`}
                        >
                          {post.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/blog/${post.id}`}
                            className="rounded-full border border-[#c7b294] px-3 py-1 text-xs font-semibold text-[#2f3f4e] transition hover:bg-[#f6efe3]"
                          >
                            View
                          </Link>
                          <Link
                            href={`/admin/posts/${post.id}/edit`}
                            className="rounded-full border border-[#b98d67] px-3 py-1 text-xs font-semibold text-[#2a6670] transition hover:bg-[#f6efe3]"
                          >
                            Edit
                          </Link>
                          <DeletePostButton postId={post.id} postTitle={post.title} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="editorial-card mt-8 p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2a6670]">
                  Website Highlight
                </p>
                <h2 className="display-font mt-2 text-4xl font-bold text-[#1f2d39]">
                  Daily Dose
                </h2>
              </div>
              <span className="rounded-full bg-[#edf7f6] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#2a6670]">
                {dailyDose.active ? "Live" : "Hidden"}
              </span>
            </div>
            <DailyDoseEditor initialDose={dailyDose} />
          </section>

          <section className="editorial-card mt-8 p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="display-font text-4xl font-bold text-[#1f2d39]">Podcast Episodes</h2>
              <Link href="/admin/podcasts/new" className="editorial-btn-primary">
                Create Episode
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#d8c8b0] text-[#61727d]">
                    <th className="pb-3 font-semibold">Title</th>
                    <th className="pb-3 font-semibold">Show</th>
                    <th className="pb-3 font-semibold">Date</th>
                    <th className="pb-3 font-semibold">Duration</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {episodes.map((episode) => (
                    <tr key={episode.id} className="border-b border-[#eadfcd]">
                      <td className="py-4 font-medium text-[#1e2f3b]">{episode.title}</td>
                      <td className="py-4 text-[#4e5f69]">{episode.showTitle}</td>
                      <td className="py-4 text-[#4e5f69]">{formatDisplayDate(episode.publishedAt)}</td>
                      <td className="py-4 text-[#4e5f69]">{episode.durationMinutes} min</td>
                      <td className="py-4">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${
                            episode.status === "published"
                              ? "bg-[#dceee7] text-[#1f6667]"
                              : "bg-[#f2e6cf] text-[#8d6330]"
                          }`}
                        >
                          {episode.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/podcasts/${episode.id}`}
                            className="rounded-full border border-[#c7b294] px-3 py-1 text-xs font-semibold text-[#2f3f4e] transition hover:bg-[#f6efe3]"
                          >
                            View
                          </Link>
                          <Link
                            href={`/admin/podcasts/${episode.id}/edit`}
                            className="rounded-full border border-[#b98d67] px-3 py-1 text-xs font-semibold text-[#2a6670] transition hover:bg-[#f6efe3]"
                          >
                            Edit
                          </Link>
                          <DeletePodcastButton
                            episodeId={episode.id}
                            episodeTitle={episode.title}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="editorial-card mt-8 p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="display-font text-4xl font-bold text-[#1f2d39]">Recent Comments</h2>
            </div>

            <div className="space-y-4">
              {comments.length ? (
                comments.map((comment) => (
                  <article
                    key={comment.id}
                    className="rounded-2xl border border-[#d7c6ae] bg-[#fdf8ef] p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <p className="font-semibold text-[#1e2f3c]">{comment.author}</p>
                          {comment.authorType === "admin" ? (
                            <span className="rounded-full bg-[#1f6973] px-2 py-0.5 text-xs font-bold text-white">
                              Author
                            </span>
                          ) : null}
                          <p className="text-[#60717b]">{formatDisplayDate(comment.createdAt)}</p>
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1f6973]">
                          {comment.postTitle || "Blog post"}
                        </p>
                        <p className="text-sm leading-relaxed text-[#445963]">{comment.message}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <CommentActionButtons
                          commentId={comment.id}
                          pinned={comment.pinned ?? false}
                          highlighted={comment.highlighted ?? false}
                        />
                        <ReplyCommentButton commentId={comment.id} postId={comment.postId} />
                        <DeleteCommentButton commentId={comment.id} author={comment.author} />
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <p className="rounded-xl border border-dashed border-[#c9b497] bg-[#fdf8ef] px-4 py-5 text-sm text-[#50616d]">
                  No comments yet.
                </p>
              )}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
