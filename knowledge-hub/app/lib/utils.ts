export function isValidUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return !!u.protocol && !!u.hostname;
  } catch {
    return false;
  }
}

export function normalizeTags(input: string | string[]): string[] {
  const arr = Array.isArray(input) ? input : input.split(",");
  const clean = arr
    .map(t => t.trim())
    .filter(Boolean)
    .map(t => t.toLowerCase());
  // de-dup while preserving order
  return Array.from(new Set(clean));
}

export function faviconFromUrl(url: string): string | null {
  try {
    const u = new URL(url);
    return `${u.origin}/favicon.ico`;
  } catch {
    return null;
  }
}

export function nowIso(): string {
  return new Date().toISOString();
}
