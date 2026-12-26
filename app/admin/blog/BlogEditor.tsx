"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  Heading3,
  Pilcrow,
  List,
  ListOrdered,
  Quote,
  Link2,
  ImagePlus,
  Eraser,
  Code2,
  Upload,
  Trash2,
  Loader2,
} from "lucide-react";
import { savePost, deletePost, type BlogActionState } from "@/lib/blog/actions";

export type EditorPost = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author: string;
  author_role: string;
  read_time: string;
  cover_image_url: string;
  content: string;
  status: "draft" | "published";
  published_date: string;
  seo_title: string;
  seo_description: string;
};

const EMPTY: EditorPost = {
  title: "",
  slug: "",
  excerpt: "",
  category: "",
  author: "",
  author_role: "",
  read_time: "",
  cover_image_url: "",
  content: "",
  status: "draft",
  published_date: "",
  seo_title: "",
  seo_description: "",
};

const inputCls =
  "w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-purple-200 focus:ring-4 focus:ring-purple-50 outline-none transition-all";
const labelCls = "block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5";
const cardCls = "bg-white rounded-2xl border border-gray-100 shadow-sm p-6";

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

async function uploadImage(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/admin/blog-image", { method: "POST", body });
  const json = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !json.url) throw new Error(json.error || "Upload failed.");
  return json.url;
}


const TOOLS: { icon: typeof Bold; label: string }[] = [
  { icon: Pilcrow, label: "Paragraph" },
  { icon: Heading2, label: "Heading" },
  { icon: Heading3, label: "Subheading" },
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: Underline, label: "Underline" },
  { icon: List, label: "Bulleted list" },
  { icon: ListOrdered, label: "Numbered list" },
  { icon: Quote, label: "Quote" },
  { icon: Link2, label: "Link" },
  { icon: ImagePlus, label: "Image" },
  { icon: Eraser, label: "Clear formatting" },
];
export function BlogEditor({
  id,
  initial,
  overridesStatic = false,
  initialMessage,
}: {
  id?: string;
  initial: EditorPost | null;
  overridesStatic?: boolean;
  initialMessage?: string;
}) {
  const start = initial ?? EMPTY;
  const [state, formAction, pending] = useActionState<BlogActionState, FormData>(savePost, null);

  const [title, setTitle] = useState(start.title);
  const [slug, setSlug] = useState(start.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(start.slug));
  const [cover, setCover] = useState(start.cover_image_url);
  const [content, setContent] = useState(start.content);
  const [htmlMode, setHtmlMode] = useState(false);
  const [uploading, setUploading] = useState<"cover" | "inline" | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [deleting, startDelete] = useTransition();
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const editorRef = useRef<HTMLDivElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const inlineInputRef = useRef<HTMLInputElement>(null);
  const savedRange = useRef<Range | null>(null);

  // Load the initial HTML into the visual editor once, and again when leaving HTML mode.
  useEffect(() => {
    if (!htmlMode && editorRef.current && editorRef.current.innerHTML !== content) {
      editorRef.current.innerHTML = content;
    }
    // Only re-sync when the mode changes; typing updates `content` from the DOM itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [htmlMode]);

  const syncFromEditor = () => {
    if (editorRef.current) setContent(editorRef.current.innerHTML);
  };

  const rememberSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
      savedRange.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = window.getSelection();
    if (sel && savedRange.current) {
      sel.removeAllRanges();
      sel.addRange(savedRange.current);
    }
  };

  const exec = (command: string, value?: string) => {
    restoreSelection();
    document.execCommand(command, false, value);
    rememberSelection();
    syncFromEditor();
  };

  const insertLink = () => {
    rememberSelection();
    const url = window.prompt("Link URL (https://… or /page)");
    if (!url) return;
    if (!/^(https?:\/\/|\/|mailto:|#)/i.test(url.trim())) {
      window.alert("Links must start with https://, http://, /, # or mailto:");
      return;
    }
    exec("createLink", url.trim());
  };

  const insertImageUrl = (url: string) => {
    const alt = window.prompt("Image description (alt text)", "") ?? "";
    const safeAlt = alt.replace(/[<>"&]/g, "");
    exec("insertHTML", `<img src="${url.replace(/"/g, "%22")}" alt="${safeAlt}" />`);
  };

  const onImageButton = () => {
    rememberSelection();
    const choice = window.prompt("Paste an image URL, or leave empty and press OK to upload from your computer.");
    if (choice === null) return;
    if (choice.trim()) {
      if (!/^(https:\/\/|\/)/.test(choice.trim())) {
        window.alert("Image URL must start with https:// or /");
        return;
      }
      insertImageUrl(choice.trim());
    } else {
      inlineInputRef.current?.click();
    }
  };

  const handleUpload = async (file: File | undefined, target: "cover" | "inline") => {
    if (!file) return;
    setUploadError(null);
    setUploading(target);
    try {
      const url = await uploadImage(file);
      if (target === "cover") setCover(url);
      else insertImageUrl(url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(null);
    }
  };

  const onDelete = () => {
    if (!id) return;
    const msg = overridesStatic
      ? "Delete your edited copy? The original built-in article will be shown again."
      : "Delete this post permanently? This cannot be undone.";
    if (!window.confirm(msg)) return;
    setDeleteError(null);
    startDelete(async () => {
      const res = await deletePost(id);
      if (res?.error) setDeleteError(res.error);
    });
  };

  const message = state?.error ? null : (state?.message ?? (state === null ? initialMessage : undefined));

  const runTool = (label: string) => {
    switch (label) {
      case "Paragraph": return exec("formatBlock", "<p>");
      case "Heading": return exec("formatBlock", "<h2>");
      case "Subheading": return exec("formatBlock", "<h3>");
      case "Bold": return exec("bold");
      case "Italic": return exec("italic");
      case "Underline": return exec("underline");
      case "Bulleted list": return exec("insertUnorderedList");
      case "Numbered list": return exec("insertOrderedList");
      case "Quote": return exec("formatBlock", "<blockquote>");
      case "Link": return insertLink();
      case "Image": return onImageButton();
      case "Clear formatting":
        exec("removeFormat");
        exec("formatBlock", "<p>");
        return;
    }
  };

  return (
    <form action={formAction} className="space-y-6">
      {id && <input type="hidden" name="id" value={id} />}
      {overridesStatic && <input type="hidden" name="overridesStatic" value="1" />}
      <input type="hidden" name="content" value={content} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="space-y-6 min-w-0">
          <div className={`${cardCls} space-y-4`}>
            <div>
              <label className={labelCls} htmlFor="title">
                Title
              </label>
              <input
                id="title"
                name="title"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!slugTouched) setSlug(slugify(e.target.value));
                }}
                className={`${inputCls} text-base font-semibold`}
                placeholder="e.g. 5 Ways to Simplify Payroll"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="slug">
                URL slug
              </label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400 font-medium whitespace-nowrap">/blog/</span>
                <input
                  id="slug"
                  name="slug"
                  required
                  value={slug}
                  readOnly={overridesStatic}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
                  }}
                  className={`${inputCls} ${overridesStatic ? "opacity-60" : ""}`}
                  placeholder="my-new-post"
                />
              </div>
            </div>
            <div>
              <label className={labelCls} htmlFor="excerpt">
                Short summary (shown on the blog list)
              </label>
              <textarea
                id="excerpt"
                name="excerpt"
                rows={2}
                maxLength={500}
                defaultValue={start.excerpt}
                className={inputCls}
                placeholder="One or two sentences. Leave empty to use the start of the article."
              />
            </div>
          </div>

          {/* Content editor */}
          <div className={cardCls}>
            <div className="flex items-center justify-between mb-3">
              <span className={labelCls + " mb-0"}>Article</span>
              <button
                type="button"
                onClick={() => {
                  if (!htmlMode) syncFromEditor();
                  setHtmlMode((m) => !m);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100"
              >
                <Code2 className="w-3.5 h-3.5" /> {htmlMode ? "Visual editor" : "Edit HTML"}
              </button>
            </div>

            {!htmlMode && (
              <div className="flex flex-wrap gap-1 p-1.5 mb-3 bg-gray-50 border border-gray-200 rounded-xl">
                {TOOLS.map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    title={label}
                    aria-label={label}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => runTool(label)}
                    className="p-2 rounded-lg text-gray-600 hover:bg-white hover:text-[#8B5CF6] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
                {uploading === "inline" && (
                  <span className="inline-flex items-center gap-1.5 px-2 text-xs font-semibold text-gray-500">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading…
                  </span>
                )}
              </div>
            )}

            {htmlMode ? (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={22}
                spellCheck={false}
                className={`${inputCls} font-mono text-xs leading-relaxed`}
              />
            ) : (
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={syncFromEditor}
                onBlur={syncFromEditor}
                onKeyUp={rememberSelection}
                onMouseUp={rememberSelection}
                data-placeholder="Start writing your article…"
                className="min-h-[420px] px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:border-purple-200 focus:ring-4 focus:ring-purple-50 prose prose-gray max-w-none prose-headings:font-bold prose-a:text-[#8B5CF6] prose-img:rounded-xl empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400"
              />
            )}
            <input
              ref={inlineInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                void handleUpload(e.target.files?.[0], "inline");
                e.target.value = "";
              }}
            />
            <p className="mt-2 text-xs text-gray-400 font-medium">
              Tip: use Heading for section titles. Scripts and embeds are removed when you save.
            </p>
          </div>

          <div className={`${cardCls} space-y-4`}>
            <span className={labelCls}>Search engine (optional)</span>
            <div>
              <label className={labelCls} htmlFor="seo_title">
                SEO title
              </label>
              <input
                id="seo_title"
                name="seo_title"
                maxLength={200}
                defaultValue={start.seo_title}
                className={inputCls}
                placeholder="Defaults to “Title | Fovestta™”"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="seo_description">
                Meta description
              </label>
              <textarea
                id="seo_description"
                name="seo_description"
                rows={2}
                maxLength={400}
                defaultValue={start.seo_description}
                className={inputCls}
                placeholder="Defaults to the short summary"
              />
            </div>
          </div>
        </div>

        {/* Side column */}
        <div className="space-y-6">
          <div className={`${cardCls} space-y-3 lg:sticky lg:top-6`}>
            <p className="text-sm font-medium text-gray-500">
              Status:{" "}
              <span className={start.status === "published" ? "font-bold text-green-600" : "font-bold text-gray-700"}>
                {id ? (start.status === "published" ? "Published" : "Draft") : "Not saved yet"}
              </span>
            </p>
            <button
              type="submit"
              name="status"
              value="published"
              disabled={pending || uploading !== null}
              className="w-full px-4 py-2.5 bg-[#8B5CF6] text-white text-sm font-bold rounded-xl hover:bg-[#7C3AED] transition-colors disabled:opacity-60"
            >
              {pending ? "Saving…" : start.status === "published" && id ? "Update live post" : "Publish"}
            </button>
            <button
              type="submit"
              name="status"
              value="draft"
              disabled={pending || uploading !== null}
              className="w-full px-4 py-2.5 bg-gray-50 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-60"
            >
              {start.status === "published" && id ? "Unpublish (save as draft)" : "Save draft"}
            </button>
            {state?.error && <p className="text-xs font-semibold text-red-500">{state.error}</p>}
            {message && <p className="text-xs font-semibold text-green-600">{message}</p>}
            {id && start.status === "published" && (
              <a
                href={`/blog/${start.slug}`}
                target="_blank"
                rel="noreferrer"
                className="block text-center text-xs font-bold text-[#8B5CF6] hover:underline"
              >
                View on site ↗
              </a>
            )}
          </div>

          <div className={`${cardCls} space-y-3`}>
            <span className={labelCls}>Cover image</span>
            {cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cover} alt="" className="w-full h-40 object-cover rounded-xl border border-gray-100" />
            ) : (
              <div className="w-full h-40 rounded-xl border border-dashed border-gray-200 flex items-center justify-center text-xs font-semibold text-gray-400">
                No cover image
              </div>
            )}
            <input
              name="cover_image_url"
              value={cover}
              onChange={(e) => setCover(e.target.value)}
              className={inputCls}
              placeholder="https://… or upload"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                disabled={uploading !== null}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-gray-50 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-60"
              >
                {uploading === "cover" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                Upload
              </button>
              {cover && (
                <button
                  type="button"
                  onClick={() => setCover("")}
                  className="px-3 py-2 bg-gray-50 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                void handleUpload(e.target.files?.[0], "cover");
                e.target.value = "";
              }}
            />
            {uploadError && <p className="text-xs font-semibold text-red-500">{uploadError}</p>}
            <p className="text-xs text-gray-400 font-medium">JPG, PNG or WebP, up to 5 MB. Wide (2:1) works best.</p>
          </div>

          <div className={`${cardCls} space-y-4`}>
            <span className={labelCls}>Details</span>
            <div>
              <label className={labelCls} htmlFor="category">
                Category
              </label>
              <input
                id="category"
                name="category"
                maxLength={80}
                defaultValue={start.category}
                className={inputCls}
                placeholder="Insights"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="published_date">
                Publish date
              </label>
              <input
                id="published_date"
                name="published_date"
                type="date"
                defaultValue={start.published_date}
                className={inputCls}
              />
              <p className="mt-1 text-xs text-gray-400 font-medium">
                Empty = today. A future date schedules the post.
              </p>
            </div>
            <div>
              <label className={labelCls} htmlFor="author">
                Author
              </label>
              <input
                id="author"
                name="author"
                maxLength={120}
                defaultValue={start.author}
                className={inputCls}
                placeholder="Fovestta Team"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="author_role">
                Author role
              </label>
              <input
                id="author_role"
                name="author_role"
                maxLength={120}
                defaultValue={start.author_role}
                className={inputCls}
                placeholder="e.g. HR Tech Expert"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="read_time">
                Read time
              </label>
              <input
                id="read_time"
                name="read_time"
                maxLength={40}
                defaultValue={start.read_time}
                className={inputCls}
                placeholder="Auto-calculated if empty"
              />
            </div>
          </div>

          {id && (
            <div className={`${cardCls} space-y-2`}>
              <button
                type="button"
                onClick={onDelete}
                disabled={deleting}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-red-50 text-red-600 text-sm font-bold rounded-xl hover:bg-red-100 transition-colors disabled:opacity-60"
              >
                <Trash2 className="w-4 h-4" /> {deleting ? "Deleting…" : "Delete post"}
              </button>
              {deleteError && <p className="text-xs font-semibold text-red-500">{deleteError}</p>}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
