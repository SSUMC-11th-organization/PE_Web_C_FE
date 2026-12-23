import "server-only";
export async function tmdbFetch(path: string, search = new URLSearchParams()) {
  const token = process.env.TMDB_ACCESS_TOKEN;
  if (!token) throw new Error("TMDB 환경 변수가 필요해요.");
  const base = process.env.TMDB_API_BASE_URL || "https://api.themoviedb.org/3";
  const url = new URL(`${base.replace(/\/$/, "")}/${path}`);
  url.search = search.toString();
  return fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(15000) });
}
