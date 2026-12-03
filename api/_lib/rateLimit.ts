/**
 * Rate limiter simples e sem dependências para as rotas de API do site.
 *
 * LIMITAÇÃO IMPORTANTE: em ambientes serverless (Vercel) cada instância tem
 * memória própria, então o limite vale "por instância". Para um limite global
 * e distribuído, troque o Map por um Redis (ex.: Upstash) mantendo a mesma
 * interface de `rateLimit()`.
 */

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  /** Timestamp (ms) em que a janela atual é reiniciada. */
  resetAt: number;
}

interface Bucket {
  count: number;
  resetAt: number;
}

const CLEANUP_THRESHOLD = 5000;

// Guarda os buckets no globalThis para sobreviver a hot-reloads em dev.
const globalStore = globalThis as unknown as {
  __rateLimitBuckets?: Map<string, Bucket>;
};

const buckets: Map<string, Bucket> =
  globalStore.__rateLimitBuckets ?? new Map<string, Bucket>();

globalStore.__rateLimitBuckets = buckets;

function cleanupIfNeeded(now: number): void {
  if (buckets.size < CLEANUP_THRESHOLD) return;
  for (const [key, bucket] of buckets) {
    if (now > bucket.resetAt) buckets.delete(key);
  }
}

/**
 * Conta uma requisição para `key` e informa se ela pode prosseguir.
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  cleanupIfNeeded(now);

  let bucket = buckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    bucket = { count: 0, resetAt: now + windowMs };
    buckets.set(key, bucket);
  }

  bucket.count += 1;

  return {
    allowed: bucket.count <= limit,
    limit,
    remaining: Math.max(0, limit - bucket.count),
    resetAt: bucket.resetAt,
  };
}

/**
 * Descobre o IP do cliente atrás de proxies (a Vercel envia x-forwarded-for).
 */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Cabeçalhos padrão de rate limit devolvidos ao cliente.
 */
export function rateLimitHeaders(
  result: RateLimitResult,
): Record<string, string> {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.ceil(result.resetAt / 1000)),
  };

  if (!result.allowed) {
    headers["Retry-After"] = String(
      Math.max(1, Math.ceil((result.resetAt - Date.now()) / 1000)),
    );
  }

  return headers;
}
