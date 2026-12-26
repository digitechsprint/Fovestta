/**
 * Strips the dangerous parts of admin-authored article HTML before it is
 * stored and later rendered with dangerouslySetInnerHTML. Only an
 * authenticated admin can write posts, so this is defence in depth (a stolen
 * session or a pasted snippet), not a full HTML sanitizer.
 */
export function sanitizeArticleHtml(html: string): string {
  let out = html;

  // Whole elements that can run code or pull in foreign content.
  out = out.replace(
    /<(script|style|iframe|object|embed|form|textarea|select|button|svg|math|template|noscript)\b[\s\S]*?<\/\1\s*>/gi,
    ""
  );
  // Void / unclosed variants of the above, plus link/meta/base.
  out = out.replace(
    /<\/?(script|style|iframe|object|embed|form|input|textarea|select|button|svg|math|template|noscript|link|meta|base|frame|frameset)\b[^>]*>/gi,
    ""
  );
  // Inline event handlers: onclick="...", onerror='...', onload=x
  out = out.replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  // srcdoc / formaction attributes.
  out = out.replace(/\s+(srcdoc|formaction)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  // Script-capable URLs in href / src / xlink:href / action.
  out = out.replace(
    /\s+(href|src|xlink:href|action)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/gi,
    (match, attr: string, _q, dq?: string, sq?: string, bare?: string) => {
      const value = (dq ?? sq ?? bare ?? "").replace(/[\s\u0000-\u001f]/g, "").toLowerCase();
      const decoded = value.replace(/&#x?[0-9a-f]+;?/gi, "");
      if (/^(javascript|vbscript):/.test(value) || /^(javascript|vbscript):/.test(decoded)) return "";
      if (/^data:/.test(value) && !(attr.toLowerCase() === "src" && /^data:image\/(png|jpe?g|gif|webp);/.test(value))) {
        return "";
      }
      return match;
    }
  );
  // CSS expressions / url(javascript:) inside style attributes.
  out = out.replace(/\s+style\s*=\s*("[^"]*"|'[^']*')/gi, (match) =>
    /expression\s*\(|javascript:|url\s*\(/i.test(match) ? "" : match
  );

  return out.trim();
}
