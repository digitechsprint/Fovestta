import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/admin/session";
import { getSupabaseAdmin } from "@/lib/supabase/server";

/** Namespaced: the Supabase project is shared with other sites. */
const BUCKET = "fovestta-blog-images";
const MAX_BYTES = 5 * 1024 * 1024;

// SVG is deliberately excluded: it can carry scripts.
const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

// /api is not covered by the proxy's /admin matcher, so check the session here.
export async function POST(request: Request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }

  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return NextResponse.json({ error: "Invalid upload." }, { status: 400 });
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file received." }, { status: 400 });
  }

  const ext = EXT_BY_TYPE[file.type];
  if (!ext) {
    return NextResponse.json({ error: "Use a JPG, PNG, WebP, GIF or AVIF image." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Image is larger than 5 MB." }, { status: 400 });
  }

  const storage = getSupabaseAdmin().storage;
  const path = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const body = new Uint8Array(await file.arrayBuffer());
  const upload = () => storage.from(BUCKET).upload(path, body, { contentType: file.type, upsert: false });

  let { error } = await upload();
  if (error && /bucket not found|not found/i.test(error.message)) {
    const created = await storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: MAX_BYTES,
      allowedMimeTypes: Object.keys(EXT_BY_TYPE),
    });
    if (created.error && !/already exists/i.test(created.error.message)) {
      console.error("blog-image createBucket failed:", created.error.message);
      return NextResponse.json({ error: "Could not prepare image storage." }, { status: 500 });
    }
    ({ error } = await upload());
  }
  if (error) {
    console.error("blog-image upload failed:", error.message);
    return NextResponse.json({ error: "Upload failed. Please try again." }, { status: 500 });
  }

  const { data } = storage.from(BUCKET).getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl });
}
