"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { PhotoPicker } from "@/components/admin/PhotoPicker";
import type { ComicEpisode } from "@/lib/comics";

type Panel = { imageUrl: string; caption: string };

const EMPTY = {
  id: undefined as string | undefined,
  title: "",
  episodeNumber: 1,
  summary: "",
  coverImageUrl: "",
  panels: [] as Panel[],
  published: false,
  publishedAt: new Date().toISOString().slice(0, 10),
};

export function StoryAdmin() {
  const [episodes, setEpisodes] = useState<ComicEpisode[]>([]);
  const [form, setForm] = useState({ ...EMPTY });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/story", { credentials: "same-origin" });
      const data = (await res.json()) as { episodes?: ComicEpisode[] };
      setEpisodes(data.episodes ?? []);
    } catch { /* ignore */ } finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const setPanel = (i: number, patch: Partial<Panel>) =>
    setForm((f) => ({ ...f, panels: f.panels.map((p, j) => (j === i ? { ...p, ...patch } : p)) }));

  const movePanel = (i: number, dir: -1 | 1) =>
    setForm((f) => {
      const j = i + dir;
      if (j < 0 || j >= f.panels.length) return f;
      const panels = [...f.panels];
      [panels[i], panels[j]] = [panels[j], panels[i]];
      return { ...f, panels };
    });

  const save = async () => {
    if (!form.title.trim()) { setMsg("Title is required."); return; }
    const panels = form.panels.filter((p) => p.imageUrl.trim());
    if (panels.length === 0) { setMsg("Add at least one panel image."); return; }

    setSaving(true); setMsg("");
    try {
      const res = await fetch("/api/admin/story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ ...form, panels }),
      });
      const data = (await res.json()) as { id?: string; error?: string };
      if (!res.ok || !data.id) throw new Error(data.error ?? "Save failed.");
      setForm({ ...EMPTY, episodeNumber: form.episodeNumber + 1 });
      setShowForm(false);
      setMsg("Saved!");
      await load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Failed.");
    } finally { setSaving(false); }
  };

  const edit = (ep: ComicEpisode) => {
    setForm({
      id: ep.id,
      title: ep.title,
      episodeNumber: ep.episodeNumber,
      summary: ep.summary,
      coverImageUrl: ep.coverImageUrl,
      panels: ep.panels.map((p) => ({ imageUrl: p.imageUrl, caption: p.caption })),
      published: ep.published,
      publishedAt: ep.publishedAt,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this episode?")) return;
    await fetch(`/api/admin/story?id=${encodeURIComponent(id)}`, {
      method: "DELETE", credentials: "same-origin",
    });
    await load();
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="display-font text-3xl font-bold text-[#1f2d39]">🎨 The Story</h1>
          <p className="text-sm text-[#5f6f79]">Build comic episodes, panel by panel</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link href="/story" className="rounded-full border border-[#d3c1a8] px-4 py-2 text-sm font-bold text-[#1f6973] hover:border-[#1f6973]">
            View
          </Link>
          <button
            onClick={() => { setForm({ ...EMPTY, episodeNumber: episodes.length + 1 }); setShowForm(!showForm); }}
            className="rounded-full bg-[#1f6973] px-4 py-2 text-sm font-bold text-white hover:bg-[#185860]"
          >
            {showForm ? "Cancel" : "+ New episode"}
          </button>
        </div>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-[#d8c8b0] bg-[#fffaf3] p-6 space-y-4">
          <div className="grid gap-3 sm:grid-cols-[100px_1fr]">
            <label className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2a6670]">Ep #</span>
              <input
                type="number" min={1} value={form.episodeNumber}
                onChange={(e) => setForm((f) => ({ ...f, episodeNumber: Number(e.target.value) || 1 }))}
                className="w-full rounded-xl border border-[#d8c8b0] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#1f6973]"
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2a6670]">Title</span>
              <input
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="e.g. The first time the red light came on"
                className="w-full rounded-xl border border-[#d8c8b0] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#1f6973]"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2a6670]">Summary (optional)</span>
            <textarea
              value={form.summary} rows={2}
              onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
              placeholder="One line about this episode…"
              className="w-full rounded-xl border border-[#d8c8b0] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#1f6973]"
            />
          </label>

          <PhotoPicker
            value={form.coverImageUrl}
            onChange={(url) => setForm((f) => ({ ...f, coverImageUrl: url }))}
            label="Cover image (optional — first panel used if blank)"
          />

          {/* Panels */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2a6670]">
                Panels ({form.panels.length})
              </span>
              <button
                onClick={() => setForm((f) => ({ ...f, panels: [...f.panels, { imageUrl: "", caption: "" }] }))}
                className="rounded-full border border-[#d3c1a8] px-3 py-1.5 text-xs font-bold text-[#1f6973] hover:border-[#1f6973]"
              >
                + Add panel
              </button>
            </div>

            {form.panels.length === 0 && (
              <p className="rounded-xl border border-dashed border-[#d3c1a8] bg-white px-4 py-8 text-center text-sm text-[#8fa3ad]">
                No panels yet — tap &ldquo;Add panel&rdquo; to start.
              </p>
            )}

            {form.panels.map((panel, i) => (
              <div key={i} className="rounded-xl border border-[#e0d4c0] bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1f2d39]">Panel {i + 1}</span>
                  <div className="flex gap-1">
                    <button onClick={() => movePanel(i, -1)} disabled={i === 0}
                      className="rounded-full border border-[#d3c1a8] px-2 py-1 text-[11px] font-bold text-[#5f6f79] disabled:opacity-30">↑</button>
                    <button onClick={() => movePanel(i, 1)} disabled={i === form.panels.length - 1}
                      className="rounded-full border border-[#d3c1a8] px-2 py-1 text-[11px] font-bold text-[#5f6f79] disabled:opacity-30">↓</button>
                    <button onClick={() => setForm((f) => ({ ...f, panels: f.panels.filter((_, j) => j !== i) }))}
                      className="rounded-full px-2 py-1 text-[11px] font-bold text-[#c08080] hover:bg-red-50">✕</button>
                  </div>
                </div>
                <PhotoPicker
                  value={panel.imageUrl}
                  onChange={(url) => setPanel(i, { imageUrl: url })}
                  label="Panel image"
                />
                <textarea
                  value={panel.caption} rows={2}
                  onChange={(e) => setPanel(i, { caption: e.target.value })}
                  placeholder="Caption / dialogue (optional)"
                  className="w-full rounded-xl border border-[#d8c8b0] bg-white px-3 py-2 text-sm outline-none focus:border-[#1f6973]"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#1f2d39]">
              <input type="checkbox" checked={form.published}
                onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
                className="h-4 w-4" />
              Publish (show on website)
            </label>
            <label className="flex items-center gap-2 text-sm text-[#5f6f79]">
              Date
              <input type="date" value={form.publishedAt}
                onChange={(e) => setForm((f) => ({ ...f, publishedAt: e.target.value }))}
                className="rounded-xl border border-[#d8c8b0] bg-white px-3 py-1.5 text-sm outline-none focus:border-[#1f6973]" />
            </label>
          </div>

          {msg && <p className="text-sm font-semibold text-[#c04a2a]">{msg}</p>}

          <button onClick={() => void save()} disabled={saving}
            className="rounded-full bg-[#1f6973] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#185860] disabled:opacity-50">
            {saving ? "Saving…" : "Save episode"}
          </button>
        </div>
      )}

      {/* Existing episodes */}
      <div className="space-y-2">
        <h2 className="display-font text-xl font-bold text-[#1f2d39]">
          Episodes {episodes.length > 0 && `(${episodes.length})`}
        </h2>
        {loading ? (
          <p className="text-sm text-[#8fa3ad]">Loading…</p>
        ) : episodes.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[#d3c1a8] bg-[#fffaf2] px-6 py-10 text-center text-sm text-[#8fa3ad]">
            No episodes yet — create your first one above.
          </p>
        ) : (
          episodes.map((ep) => (
            <div key={ep.id} className="flex items-center gap-3 rounded-2xl border border-[#e0d4c0] bg-[#fffaf2] p-4">
              {(ep.coverImageUrl || ep.panels[0]?.imageUrl) && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={ep.coverImageUrl || ep.panels[0].imageUrl} alt=""
                  className="h-12 w-12 shrink-0 rounded-lg border border-[#d3c1a8] object-cover" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-[#1f2d39]">
                  Ep {ep.episodeNumber} · {ep.title}
                </p>
                <p className="text-xs text-[#8fa3ad]">
                  {ep.panelCount} panels · {ep.published ? "published" : "draft"}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => edit(ep)}
                  className="rounded-full border border-[#d3c1a8] px-3 py-1.5 text-xs font-bold text-[#455964] hover:border-[#1f6973] hover:text-[#1f6973]">
                  Edit
                </button>
                <button onClick={() => void remove(ep.id)}
                  className="rounded-full px-3 py-1.5 text-xs font-bold text-[#c08080] hover:bg-red-50">
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
