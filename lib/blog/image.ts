/**
 * next/image can only optimize hosts listed in next.config.ts. Admins may paste
 * any image URL, so anything else is rendered unoptimized instead of crashing.
 */
const OPTIMIZABLE = /^https:\/\/(images\.unsplash\.com|oirbzenohjlmvaxwyflz\.supabase\.co\/storage\/v1\/object\/public)\//;

export function canOptimize(src: string): boolean {
  return src.startsWith("/") || OPTIMIZABLE.test(src);
}
