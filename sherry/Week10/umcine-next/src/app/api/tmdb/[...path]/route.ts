import { tmdbFetch } from "../../../../lib/tmdb";
export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
 const { path } = await params;
 const endpoint = path.join("/");
 if (!/^(movie\/popular|movie\/[1-9]\d*|search\/movie)$/.test(endpoint)) return Response.json({message:"Not found"},{status:404});
 try {
  const input = new URL(request.url).searchParams;
  const search = new URLSearchParams({ language: "ko-KR", include_adult: "false" });
  for (const key of ["query", "page"]) { const value = input.get(key); if (value) search.set(key,value); }
  const result = await tmdbFetch(endpoint,search);
  return new Response(await result.text(), { status: result.status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
 } catch { return Response.json({message:"영화 정보를 불러오지 못했어요."},{status:502}); }
}
