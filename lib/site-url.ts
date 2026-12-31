export function getSiteUrl(path = "/") {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  try {
    const baseUrl = new URL(
      configuredUrl || (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000")
    );
    return new URL(path, baseUrl).toString();
  } catch {
    if (typeof window !== "undefined") {
      return new URL(path, window.location.origin).toString();
    }
    return new URL(path, "http://localhost:3000").toString();
  }
}
