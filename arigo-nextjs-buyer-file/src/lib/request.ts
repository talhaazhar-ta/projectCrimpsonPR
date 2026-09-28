// Small helpers shared by the /api routes.

// nginx overwrites X-Real-IP and appends the peer to X-Forwarded-For, so those (not the
// first XFF entry, which the client controls) are the trustworthy values.
export function clientIp(req: Request) {
  const real = req.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const fwd = req.headers.get("x-forwarded-for")?.split(",").pop()?.trim();
  return fwd || "unknown";
}

/** Sliding-window limiter. Per-process memory: fine for a single pm2 instance behind nginx. */
export function createRateLimiter(windowMs: number, max: number) {
  const hits = new Map<string, number[]>();
  return (key: string) => {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) {
      hits.set(key, recent);
      return true;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5_000) {
      for (const [k, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    }
    return false;
  };
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

// Header values must never carry line breaks.
export const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
